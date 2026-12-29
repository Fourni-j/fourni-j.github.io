# Builds the FridgeBuddy food storage guides (one page per food and language,
# plus a hub per language) from _data/fridgebuddy_storage.yml.
module FridgeBuddy
  class StorageGuides < Jekyll::Generator
    safe true

    LANGS = { "en" => "en-US", "fr" => "fr", "de" => "de" }.freeze

    def generate(site)
      @data = site.data["fridgebuddy_storage"] or return
      foods = @data.fetch("foods")

      LANGS.each_key do |lang|
        t = @data.fetch("text").fetch(lang)
        foods.each { |food| site.pages << food_page(site, food, lang, t, foods) }
        site.pages << hub_page(site, lang, t, foods)
        site.pages << seasonal_page(site, lang, t, foods) if @data["seasonal"]
      end
    end

    private

    def food_page(site, food, lang, t, foods)
      rows = food.fetch("rows").map { |row| format_row(row, lang, t) }
      primary = rows.first
      vars = food_vars(food, lang, t, primary)
      intro_freezer = primary["freezer_keyword"] ? fill(t["freezer_sentence_none"], vars) : fill(t["freezer_sentence"], vars)
      meta_key = primary["freezer_keyword"] ? "meta_nofreeze" : "meta"
      freeze_answer = primary["freezer_keyword"] ? t["faq_freeze_no"] : t["faq_freeze_yes"]
      siblings = foods.select { |other| other["category"] == food["category"] && other != food }.first(4)

      snippet_test = lang == "en" && @data.fetch("snippet_test", []).include?(food["id"])
      meta_key = "meta_checker" if snippet_test && !primary["freezer_keyword"]

      build(site, food_url(food, lang), lang, food.fetch("id"),
        "title" => fill(t["title"], vars),
        "page_title" => snippet_test ? page_title(t, vars, "page_title_checker") : page_title(t, vars),
        "meta_description" => fill(t[meta_key], vars),
        "storage_answer" => answer(food, lang, t),
        "storage_checker" => checker(food, lang, t, vars),
        "calculator_script" => "/assets/js/storage-checker.js",
        "intro" => fill(t["intro"], vars.merge("freezer_sentence" => intro_freezer)),
        "storage_rows" => rows,
        "storage_category" => food["category"],
        "faq" => [
          { "question" => fill(t["faq_fridge_q"], vars), "answer" => fill(t[food["source"] == "foodkeeper" ? "faq_fridge_a_foodkeeper" : "faq_fridge_a"], vars) },
          { "question" => fill(t["faq_freeze_q"], vars), "answer" => fill(freeze_answer, vars) }
        ],
        "storage_source" => source_line(food, t),
        "related_links" => seasonal_links(lang, t, food) + siblings.map { |other|
          { "title" => other["label"][lang], "description" => t["related_food_desc"], "url" => food_url(other, lang) }
        } + [
          { "title" => t["related_hub"], "description" => t["related_hub_desc"], "url" => @data["hubs"][lang] },
          { "title" => t["related_tracker"], "description" => t["related_tracker_desc"], "url" => t["tracker_url"] }
        ],
        "hreflang" => LANGS.keys.to_h { |code| [code, food_url(food, code)] })
    end

    def hub_page(site, lang, t, foods)
      groups = @data.fetch("categories").map do |category|
        {
          "name" => t["categories"][category]["name"],
          "foods" => foods.select { |food| food["category"] == category }.map { |food|
            row = format_row(food["rows"].first, lang, t)
            { "label" => food["label"][lang], "url" => food_url(food, lang), "fridge" => row["fridge"], "freezer" => row["freezer"] }
          }
        }
      end

      build(site, @data["hubs"][lang], lang, "hub",
        "title" => t["hub_title"],
        "page_title" => t["hub_page_title"],
        "meta_description" => t["hub_meta"],
        "intro" => t["hub_intro"],
        "storage_groups" => groups,
        "related_links" => seasonal_links(lang, t) + @data.fetch("articles", []).map { |article| article.fetch(lang) } + [
          { "title" => t["related_tracker"], "description" => t["related_tracker_desc"], "url" => t["tracker_url"] }
        ],
        "hreflang" => @data["hubs"].dup)
    end

    # A seasonal page (Christmas dinner) listing a hand-picked set of foods, grouped like the hub.
    def seasonal_page(site, lang, t, foods)
      st = t.fetch("seasonal")
      groups = @data["seasonal"].fetch("groups").map do |group|
        {
          "name" => st["groups"].fetch(group["id"]),
          "foods" => group.fetch("foods").map { |id|
            food = foods.find { |f| f["id"] == id } or raise ArgumentError, "Unknown seasonal food: #{id}"
            row = format_row(food["rows"].first, lang, t)
            { "label" => food["label"][lang], "url" => food_url(food, lang), "fridge" => row["fridge"], "freezer" => row["freezer"] }
          }
        }
      end

      build(site, seasonal_url(lang), lang, "seasonal",
        "title" => st["title"],
        "page_title" => st["page_title"],
        "meta_description" => st["meta"],
        "intro" => st["intro"],
        "storage_groups" => groups,
        "storage_seasonal_tips" => st["tips"],
        "storage_source" => fill(t["source_both"], "url" => @data["source"]["url"], "date" => t["source_date"],
          "foodkeeper_url" => @data["foodkeeper"]["url"], "foodkeeper_date" => t["foodkeeper_date"]),
        "related_links" => [
          { "title" => t["related_hub"], "description" => t["related_hub_desc"], "url" => @data["hubs"][lang] },
          { "title" => t["related_tracker"], "description" => t["related_tracker_desc"], "url" => t["tracker_url"] }
        ],
        "hreflang" => LANGS.keys.to_h { |code| [code, seasonal_url(code)] })
    end

    def seasonal_url(lang)
      "#{@data['hubs'][lang]}#{@data['seasonal']['slug'][lang]}/"
    end

    # Link to the seasonal page from the hub and from every food it lists.
    def seasonal_links(lang, t, food = nil)
      season = @data["seasonal"] or return []
      return [] if food && season["groups"].none? { |group| group["foods"].include?(food["id"]) }

      [{ "title" => t["seasonal"]["title"], "description" => t["seasonal"]["link_desc"], "url" => seasonal_url(lang) }]
    end

    # Guides cite the USDA cold storage chart unless the food only appears in the USDA FoodKeeper data.
    def source_line(food, t)
      return fill(t["source"], "url" => @data["source"]["url"], "date" => t["source_date"]) unless food["source"] == "foodkeeper"

      fill(t["source_foodkeeper"], "url" => @data["foodkeeper"]["url"], "date" => t["foodkeeper_date"])
    end

    def build(site, url, lang, id, data)
      page = Jekyll::PageWithoutAFile.new(site, site.source, url.delete_prefix("/"), "index.html")
      page.content = "{% include fridgebuddy-storage-guide.html %}"
      t = @data["text"][lang]
      page.data.merge!(
        "layout" => "fridgebuddy-page",
        "lang" => LANGS[lang],
        "canonical_path" => url,
        "schema_type" => "web_page",
        "storage_guide" => id,
        "ios_app_id" => 1500190823,
        "app_name" => "FridgeBuddy",
        "social_image" => "/assets/app-pages/fridgebuddy-icon.png",
        "date_published" => @data["date_published"],
        "date_modified" => @data["date_modified"],
        "last_modified_at" => Date.iso8601(@data["date_modified"]),
        "date_modified_display" => display_date(@data["date_modified"], lang),
        "storage_track" => fill(t["track_body"], "tracker_url" => t["tracker_url"]),
        "storage_source" => fill(t["source"], "url" => @data["source"]["url"], "date" => t["source_date"])
      )
      page.data.merge!(data)
      page
    end

    # Drop the "fridge and freezer" suffix when it would push the title past what search results show.
    def page_title(t, vars, key = "page_title")
      full = fill(t[key], vars)
      full.length > 62 ? fill(t["page_title_short"], vars) : full
    end

    # The two figures shown first: the primary row's fridge and freezer times, compact.
    def answer(food, lang, t)
      row = food.fetch("rows").first
      freezer_keyword = t["durations"].key?(row["freezer"])
      {
        "fridge" => short_duration(row["fridge"], t),
        "freezer" => freezer_keyword ? { "number" => t["durations_short"][row["freezer"]], "unit" => "" } : short_duration(row["freezer"], t),
        "freezer_keyword" => freezer_keyword,
        "fridge_detail" => food.dig("answer_note", lang)
      }
    end

    # Data for the "When does mine expire?" checker: the shortest fridge time of each row.
    def checker(food, lang, t, vars)
      rows = food.fetch("rows").filter_map do |row|
        match = row.fetch("fridge").match(/\A(\d+)(?:-\d+)? (day|week|month)\z/) or next
        { "label" => row.dig("variant", lang), "amount" => match[1].to_i, "unit" => match[2],
          "range" => duration(row["fridge"], t), "use_by" => row["or_use_by"] ? true : false }
      end
      return nil if rows.empty?

      { "rows" => rows,
        "days_ago" => [2, 3].map { |n| { "value" => n, "label" => t["checker_days_ago"].sub("{n}", n.to_s) } },
        "event_title" => fill(t["checker_event_title"], vars), "event_note" => fill(t["checker_event_note"], vars) }
    end

    # "3-5 day" -> { "number" => "3–5", "unit" => "days" } for the answer tiles.
    def short_duration(value, t)
      match = value.match(/\A(\d+)(?:-(\d+))? (day|week|month|year)\z/) or return { "number" => duration(value, t), "unit" => "" }
      min, max, unit = match.captures
      singular, plural = t["units"].fetch(unit)
      { "number" => max ? "#{min}–#{max}" : min, "unit" => (max || min).to_i == 1 ? singular : plural }
    end

    def food_url(food, lang)
      "#{@data['hubs'][lang]}#{food['slug'][lang]}/"
    end

    def food_vars(food, lang, t, primary)
      name = food["name"][lang]
      number = food.dig("plural", lang) ? "plural" : "singular"
      {
        "name" => name,
        "name_cap" => name[0].upcase + name[1..],
        "name_acc" => food.dig("name_acc", lang) || name,
        "label" => food["label"][lang],
        "does" => t["does"][number],
        "keeps" => t["keeps"][number],
        "fridge" => primary["fridge"],
        "fridge_cap" => primary["fridge"][0].upcase + primary["fridge"][1..],
        "freezer" => primary["freezer"],
        "freezer_short" => primary["freezer_short"]
      }
    end

    def format_row(row, lang, t)
      fridge = duration(row.fetch("fridge"), t)
      fridge = "#{fridge} #{t[row['unopened'] ? 'unopened_or_use_by' : 'or_use_by']}" if row["or_use_by"]
      keyword = t["durations"].key?(row.fetch("freezer"))
      {
        "variant" => row.dig("variant", lang),
        "fridge" => fridge,
        "freezer" => duration(row["freezer"], t),
        "freezer_short" => keyword ? t["durations_short"][row["freezer"]] : duration(row["freezer"], t),
        "freezer_keyword" => keyword
      }
    end

    # "1-2 day" -> "1 to 2 days"; "9 month" -> "9 months"; keywords use the translated text.
    def duration(value, t)
      return t["durations"][value] if t["durations"].key?(value)

      match = value.match(/\A(\d+)(?:-(\d+))? (day|week|month|year)\z/) or raise ArgumentError, "Bad storage duration: #{value}"
      min, max, unit = match.captures
      singular, plural = t["units"].fetch(unit)
      noun = (max || min).to_i == 1 ? singular : plural
      max ? "#{fill(t['range'], 'min' => min, 'max' => max)} #{noun}" : "#{min} #{noun}"
    end

    def fill(template, vars)
      template.gsub(/%\{(\w+)\}/) { vars.fetch(Regexp.last_match(1)) }
    end

    MONTHS = {
      "fr" => %w[janvier février mars avril mai juin juillet août septembre octobre novembre décembre],
      "de" => %w[Januar Februar März April Mai Juni Juli August September Oktober November Dezember]
    }.freeze

    def display_date(iso, lang)
      date = Date.iso8601(iso)
      case lang
      when "fr" then "#{date.day} #{MONTHS['fr'][date.month - 1]} #{date.year}"
      when "de" then "#{date.day}. #{MONTHS['de'][date.month - 1]} #{date.year}"
      else date.strftime("%B %-d, %Y")
      end
    end
  end
end
