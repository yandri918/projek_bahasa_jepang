begin;
insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('一', 5, 1, 1, '一', '{}'::text[], array['イチ', 'イツ']::text[], array['ひと-', 'ひと.つ']::text[], array['one', 'one radical (no.1)']::text[], '[{"order":1,"d":"M11,54.25c3.19,0.62,6.25,0.75,9.73,0.5c20.64-1.5,50.39-5.12,68.58-5.24c3.6-0.02,5.77,0.24,7.57,0.49","type":"㇐"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('七', 5, 1, 2, null, array['一', '乙']::text[], array['シチ']::text[], array['なな', 'なな.つ', 'なの']::text[], array['seven']::text[], '[{"order":1,"d":"M15.5,51.75c1.82,0.5,4.38,0.88,6.96,0.5c16.91-2.45,50.92-8.12,64.44-8.74c3.02-0.14,4.84,0.24,6.35,0.49","type":"㇐"},{"order":2,"d":"M43,20c1.38,1.38,2.15,3.25,2.15,5.26C45.15,29.5,45,71.84,45,76c0,10.5,2.25,12.25,20.25,12.25c18.75,0,20-3.75,20-2.75","type":"㇄"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('万', 5, 2, 3, '一', array['一']::text[], array['マン', 'バン']::text[], array['よろず']::text[], array['ten thousand', '10,000']::text[], '[{"order":1,"d":"M14.38,24.73c2.3,0.54,6.52,0.78,8.81,0.54c21.57-2.27,44.44-5.64,64.9-5.98c3.83-0.06,6.12,0.26,8.04,0.53","type":"㇐"},{"order":2,"d":"M51,41.5c1.45,0.7,3.19,1.43,5.19,1.74c7.31,1.14,17.05,1.94,22.64,1.5c4.64-0.37,6.38,1.08,5.17,4.73C77.88,68,72.75,78.75,63.87,90.4c-7.6,9.97-10.12,3.22-12.62,0.2","type":"㇆"},{"order":3,"d":"M51.75,25.5c0.5,2,0.22,3.78-0.21,5.89C48.95,43.8,34.75,73.38,13.56,87.97","type":"㇒"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('三', 5, 1, 3, '一', array['一']::text[], array['サン', 'ゾウ']::text[], array['み', 'み.つ', 'みっ.つ']::text[], array['three']::text[], '[{"order":1,"d":"M27.5,23.65c3.09,0.73,6.29,0.36,9.4,0.06c10.2-1,27-2.94,38.97-3.57c3.06-0.16,6.09-0.2,9.14,0.23","type":"㇐"},{"order":2,"d":"M28.75,55.14c3.13,0.76,6.46,0.43,9.64,0.2c10.03-0.72,23.97-2.63,34.73-3.12c2.7-0.12,5.45-0.16,8.13,0.3","type":"㇐"},{"order":3,"d":"M13,87.83c3.94,1.01,7.72,0.96,11.75,0.72c18.41-1.07,41.27-3.39,61.12-4.07c3.63-0.13,7.2-0.1,10.75,0.78","type":"㇐"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('上', 5, 1, 3, null, array['卜', '一']::text[], array['ジョウ', 'ショウ', 'シャン']::text[], array['うえ', '-うえ', 'うわ-', 'かみ', 'あ.げる', '-あ.げる', 'あ.がる', '-あ.がる', 'あ.がり', '-あ.がり', 'のぼ.る', 'のぼ.り', 'のぼ.せる', 'のぼ.す', 'たてまつ.る']::text[], array['above', 'up']::text[], '[{"order":1,"d":"M52.31,15.88c1.15,1.15,2.01,3.12,2.01,5.12c0,0.82-0.22,63.62-0.25,64.63","type":"㇑a"},{"order":2,"d":"M58,44.75c7-0.62,14.25-2.5,17.75-3c1.38-0.2,3.5-0.38,4.75,0","type":"㇐b/㇔"},{"order":3,"d":"M13.38,88.28c3.6,1.15,7.45,0.62,11.13,0.34c16.23-1.23,41.16-2.66,60.24-2.92c3.65-0.05,7.47-0.32,11,0.82","type":"㇐"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('下', 5, 1, 3, '一', array['一', '卜']::text[], array['カ', 'ゲ']::text[], array['した', 'しも', 'もと', 'さ.げる', 'さ.がる', 'くだ.る', 'くだ.り', 'くだ.す', '-くだ.す', 'くだ.さる', 'お.ろす', 'お.りる']::text[], array['below', 'down', 'descend', 'give', 'low', 'inferior']::text[], '[{"order":1,"d":"M13.25,22.5c0.94,0.23,5.18,0.96,7.74,0.75c17.87-1.5,46.54-4.75,66.38-4.75c2.92,0,6.42,0.75,7.88,1.25","type":"㇐"},{"order":2,"d":"M52.97,23.25c0.93,1.07,1.56,2.75,1.56,5.3c0,8.65-0.2,39.42-0.27,57.2c-0.02,3.86-0.02,5.89-0.02,8.25","type":"㇑"},{"order":3,"d":"M67.83,37.17C72.75,39.5,79.88,47.62,82,52.12","type":"㇔"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('中', 5, 1, 4, '丨', array['口', '丨']::text[], array['チュウ']::text[], array['なか', 'うち', 'あた.る']::text[], array['in', 'inside', 'middle', 'mean', 'center']::text[], '[{"order":1,"d":"M19.89,36.87c1,1,1.74,2.25,2.01,3.65c1.13,5.71,2.58,13.06,4.17,22.97c0.27,1.68,0.55,4.43,0.83,6.26","type":"㇑"},{"order":2,"d":"M23.33,39.51C37.12,37.62,70.88,34,84,33.24c4.38-0.25,6,1.14,5.12,4.42c-1.53,5.7-5.61,20.18-6.12,22.09","type":"㇕b"},{"order":3,"d":"M27.74,64.84C40.12,63.62,61.86,62.2,79,60.77c2.36-0.2,5.75-0.27,7.25-0.27","type":"㇐b"},{"order":4,"d":"M52.5,11.5c1.44,1.44,2.25,3.5,2.25,5.06c0,0.9,0.06,56.6-0.15,76.69c-0.03,3.3-0.07,5.6-0.1,6.5","type":"㇑"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('九', 5, 1, 2, null, array['丿', '乙']::text[], array['キュウ', 'ク']::text[], array['ここの', 'ここの.つ']::text[], array['nine']::text[], '[{"order":1,"d":"M41.88,14.38c1,1.38,1.5,3.25,1.5,5.12c0,40.13-9.12,57.5-28.5,68.75","type":"㇒"},{"order":2,"d":"M13.5,45.75c2.88,0.85,5.78,0.05,8.58-0.66c8.47-2.14,39.88-9.79,40.92-9.84c2.5-0.12,4.75,0.5,4.25,4.75c-0.5,4.25-5.5,20.75-7,32.5c-2.23,17.46,2,19.37,18.21,19.37c13.79,0,19.01-1.07,19.27-10.12","type":"㇈"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('二', 5, 1, 2, '二', '{}'::text[], array['ニ', 'ジ']::text[], array['ふた', 'ふた.つ', 'ふたたび']::text[], array['two', 'two radical (no. 7)']::text[], '[{"order":1,"d":"M25.25,32.4c1.77,0.37,4.78,0.56,6.55,0.37c10.82-1.15,28.82-3.4,41.24-3.76c2.95-0.09,4.73,0.18,6.21,0.36","type":"㇐"},{"order":2,"d":"M12,80.75c2.37,0.5,6.73,0.67,9.09,0.5c23.79-1.75,45.04-4.12,67.49-4.74c3.95-0.11,6.32,0.24,8.3,0.49","type":"㇐"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('五', 5, 1, 4, null, array['二', '一']::text[], array['ゴ']::text[], array['いつ', 'いつ.つ']::text[], array['five']::text[], '[{"order":1,"d":"M31.75,23.15c2.8,0.67,5.54,0.42,8.36,0.12c9.3-0.99,22.18-2.4,34.14-3.21c2.49-0.17,5.04-0.33,7.5,0.2","type":"㇐"},{"order":2,"d":"M55.75,25.25c0.62,1.25,1.02,3.01,0.5,5c-3.12,11.88-14,44.12-19.75,59","type":"㇑a"},{"order":3,"d":"M25.5,55.25c2.07,1.24,4.73,1.03,7,0.81c15.49-1.45,29.89-3.03,42.25-4.06c3-0.25,4.25,1.75,3.5,3.75c-2.24,5.96-6,20.75-7.75,31.5","type":"㇕c"},{"order":4,"d":"M11.25,90.5c3.04,0.81,6.52,0.63,9.63,0.41c15.71-1.1,43.9-2.8,67.75-3.8c3.41-0.14,6.9-0.4,10.25,0.39","type":"㇐"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('人', 5, 1, 2, '人', '{}'::text[], array['ジン', 'ニン']::text[], array['ひと', '-り', '-と']::text[], array['person']::text[], '[{"order":1,"d":"M54.5,20c0.37,2.12,0.23,4.03-0.22,6.27C51.68,39.48,38.25,72.25,16.5,87.25","type":"㇒"},{"order":2,"d":"M46,54.25c6.12,6,25.51,22.24,35.52,29.72c3.66,2.73,6.94,4.64,11.48,5.53","type":"㇏"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('今', 5, 2, 4, '人', array['人', '一']::text[], array['コン', 'キン']::text[], array['いま']::text[], array['now']::text[], '[{"order":1,"d":"M49.42,14.25c0.1,1.11-0.11,2.93-0.71,4.47C44.5,29.5,32,47.25,11.5,61.75","type":"㇒"},{"order":2,"d":"M50.66,18.99c6.1,7.28,32.37,31.03,39.1,36.36c2.28,1.81,5.21,2.58,7.49,3.09","type":"㇏"},{"order":3,"d":"M39.23,50.26c1.27,0.24,2.64,0.37,4.13,0.18c5.39-0.68,11.02-1.69,15.86-2.31c1.8-0.23,3.66-0.38,4.8-0.08","type":"㇐"},{"order":4,"d":"M33.25,67.75c2.12,0.38,3.57,0.61,6,0.25c6.31-0.93,18.5-3.25,25.24-4.44C68.48,62.85,70,65,68,68.75C63.33,77.5,58.75,85,53,94.5","type":"㇇"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('休', 5, 1, 6, '亻', array['亻', '木']::text[], array['キュウ']::text[], array['やす.む', 'やす.まる', 'やす.める']::text[], array['rest', 'day off', 'retire', 'sleep']::text[], '[{"order":1,"d":"M35,16.5c0.25,1.75,0.25,4.25-0.88,6.8C28.91,35.01,22.37,46.02,10.5,60.29","type":"㇒"},{"order":2,"d":"M26.28,42.5c0.72,1.25,1.26,3.48,1.26,4.75c0,12.75-0.07,29.88-0.26,42.25c-0.02,1.54-0.04,2.97-0.04,4.25","type":"㇑"},{"order":3,"d":"M37.65,38.83c2.45,0.97,5.18,0.75,7.73,0.54c11.76-0.97,24.94-3.35,37.49-4.01c2.65-0.14,5.39-0.22,7.99,0.39","type":"㇐"},{"order":4,"d":"M61.43,14c0.82,0.75,1.87,2.12,1.87,3.7c0,8.8,0.05,53.72-0.12,72.05c-0.03,2.88-0.06,4.91-0.08,5.75","type":"㇑"},{"order":5,"d":"M62.43,38.32c0,2.18-1.1,4.31-1.9,6.04C54.57,57.4,44.96,71.84,35,78.75","type":"㇒"},{"order":6,"d":"M64.12,38.08c4.45,8.37,16.21,25.33,24.99,33.19c1.96,1.76,4.35,4.18,6.9,5","type":"㇏"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('何', 5, 2, 7, '亻', array['亻', '可', '丁', '一', '口', '亅']::text[], array['カ']::text[], array['なに', 'なん', 'なに-', 'なん-']::text[], array['what']::text[], '[{"order":1,"d":"M32.5,13.75c0.23,2.1-0.19,3.81-0.8,5.66c-3.95,11.84-9.67,23.37-20.45,37.34","type":"㇒"},{"order":2,"d":"M26.76,36.5c1.24,1.5,1.54,3.04,1.54,5.5c0,9.46-0.13,30.79-0.17,44.62c-0.01,2.6-0.01,4.94-0.01,6.88","type":"㇑"},{"order":3,"d":"M38.88,26.64c1.74,0.5,4.68,0.67,6.41,0.5c13.21-1.27,33.84-4.77,46.26-5.86c2.88-0.25,4.63,0.24,6.08,0.49","type":"㇐"},{"order":4,"d":"M40.87,44c0.75,0.75,1.26,1.62,1.36,2.21c0.67,4.06,1.44,10.16,2.25,16.3c0.27,2.04,0.26,2.01,0.47,3.75","type":"㇑"},{"order":5,"d":"M43.27,45.6c6.28-1.17,15.14-2.97,19.73-3.72c3.13-0.51,4.4,0.31,3.68,3.51c-0.86,3.86-2.49,10.33-3.28,14.14","type":"㇕b"},{"order":6,"d":"M45.59,63.17c3.71-0.39,9.45-1.24,14.45-1.85c1.89-0.23,3.82-0.47,5.75-0.69","type":"㇐b"},{"order":7,"d":"M83.25,24.75c1,1,1.74,2.18,1.81,4.99c0.33,13.52-0.21,56.44-0.21,61.04c0,10.71-6.35,2.71-9.18-0.77","type":"㇚"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('先', 5, 1, 6, '儿', array['儿', '丿']::text[], array['セン']::text[], array['さき', 'ま.ず']::text[], array['before', 'ahead', 'previous', 'future', 'precedence']::text[], '[{"order":1,"d":"M37.51,21c0.07,0.62,0.15,1.61-0.14,2.49C35.25,29.88,31.62,37.38,24.5,45","type":"㇒"},{"order":2,"d":"M38.13,32.04c1.5,0.09,3.95-0.16,4.64-0.22c6.48-0.57,20.36-1.82,27.82-2.94c1.65-0.25,3.66-0.13,5.16,0.27","type":"㇐"},{"order":3,"d":"M52.81,12.38c1.28,1.28,2.01,3.12,2.01,4.75c0,0.75-0.05,31.92-0.07,32.87","type":"㇑a"},{"order":4,"d":"M15.88,53.26c3.42,0.98,7.15,0.5,10.62,0.22c15.99-1.3,38.99-3.55,59-4.4c2.94-0.13,5.84-0.03,8.75,0.47","type":"㇐"},{"order":5,"d":"M45.18,55.68c0.32,1.45,0.15,2.48-0.15,3.85C43.24,67.65,35,86.62,20,96.38","type":"㇒"},{"order":6,"d":"M60.49,53.62c1.07,1.07,1.38,2.71,1.38,4.98c0,7.78-0.22,14.88-0.22,21.89c0,15.14,1.1,16.04,15.85,16.04c14.62,0,15.64-1.78,15.64-11.29","type":"㇟"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('入', 5, 1, 2, '入', '{}'::text[], array['ニュウ', 'ジュ']::text[], array['い.る', '-い.る', '-い.り', 'い.れる', '-い.れ', 'はい.る']::text[], array['enter', 'insert']::text[], '[{"order":1,"d":"M54.75,48.75c-0.5,2-1.1,3.2-2.07,4.62C44.22,65.8,27.98,81.44,14.5,88","type":"㇒"},{"order":2,"d":"M36.5,20c8.25,1.38,15.12,34,48.81,62.08c2.71,2.26,5.56,4.8,9.44,6.42","type":"㇏"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('八', 5, 1, 2, '八', '{}'::text[], array['ハチ', 'ハツ']::text[], array['や', 'や.つ', 'やっ.つ', 'よう']::text[], array['eight', 'eight radical (no. 12)']::text[], '[{"order":1,"d":"M37.22,45c0.28,1.5,0.2,3.21-0.86,5.48c-4.23,9.02-11.48,20.4-24.1,32.02","type":"㇒"},{"order":2,"d":"M48,27.25c9.38,0.25,21.12,30,37.27,45.72c3.79,3.69,6.73,5.66,9.98,7.03","type":"㇏"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('六', 5, 1, 4, null, array['亠', '八']::text[], array['ロク', 'リク']::text[], array['む', 'む.つ', 'むっ.つ', 'むい']::text[], array['six']::text[], '[{"order":1,"d":"M51.87,17.5c1.78,1.78,2.71,3.48,2.71,6.5c0,6.46,0.12,9.16,0.12,14.35","type":"㇑a"},{"order":2,"d":"M13.5,42.13c3.27,0.74,7.11,0.89,9.93,0.64c21.56-1.9,41.78-5.02,61.41-5.47c4.8-0.11,7.49,0.31,11.06,1.07","type":"㇐"},{"order":3,"d":"M38.11,58.6c0.51,1.37,0.42,3.67-0.49,5.29C33.38,71.38,24,82.38,15.41,88.75","type":"㇒"},{"order":4,"d":"M70.16,59.92c9.96,8.61,18.18,18.54,23.16,28.99","type":"㇔/㇏"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('円', 5, 1, 4, '冂', array['冂']::text[], array['エン']::text[], array['まる.い', 'まる', 'まど', 'まど.か', 'まろ.やか']::text[], array['circle', 'yen', 'round']::text[], '[{"order":1,"d":"M21.75,19.8c0.91,0.91,1.47,3.23,1.5,5.45c0.2,13.9,0.03,47.69,0.03,62.5c0,2-0.03,4.99-0.03,6","type":"㇑"},{"order":2,"d":"M24.06,21.56c15.07-1.68,49.46-5.58,57.92-6.31c2.9-0.25,4.78,1.88,4.78,4.27c0,13.48,0,53.21,0,67.48c0,9.75-4.25,6.5-8.5,1.5","type":"㇆a"},{"order":3,"d":"M52.25,20.75c0.88,0.88,1.5,2,1.5,3.71c0,6.76,0,27.54,0,31.04","type":"㇑a"},{"order":4,"d":"M24.75,59.75c14.62-1.75,43-4.25,60.5-5.25","type":"㇐a"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('出', 5, 1, 5, null, array['山', '丨', '凵']::text[], array['シュツ', 'スイ']::text[], array['で.る', '-で', 'だ.す', '-だ.す', 'い.でる', 'い.だす']::text[], array['exit', 'leave', 'go out', 'come out', 'put out', 'protrude']::text[], '[{"order":1,"d":"M52.76,13.38c1.42,1.42,1.86,2.91,1.86,5.31c0,3.18,0.19,61.81,0.19,68.31","type":"㇑a"},{"order":2,"d":"M29.02,36.13c0.98,1.12,1.23,2.87,1.06,4.04c-0.4,2.82-1.02,7.67-2.78,13.4c-0.43,1.41,0.07,2.84,1.55,2.39c10.61-3.24,33.9-5.33,55.97-6.28","type":"㇄a"},{"order":3,"d":"M86.31,30.63c0.94,1.37,1.17,3,0.94,4.87c-0.62,5.12-0.86,7.07-1.66,13.48c-0.15,1.19-0.34,1.9-0.51,3.4","type":"㇑"},{"order":4,"d":"M25.27,71.13c1.11,1.11,1.6,2.74,1.31,4.29c-0.53,2.8-1.27,8.92-3.03,14.65c-0.43,1.41,0.57,3.11,2.05,2.64c12.9-4.08,41.9-6.21,59.47-7.03","type":"㇄a"},{"order":5,"d":"M85.06,66.88c1.06,1.49,1.56,3.12,1.44,5.37c-0.27,4.8-0.23,9.14-0.45,13.51c-0.08,1.54-0.17,3.17-0.3,4.99","type":"㇑"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('前', 5, 2, 9, null, array['八', '月', '刂']::text[], array['ゼン']::text[], array['まえ', '-まえ']::text[], array['in front', 'before']::text[], '[{"order":1,"d":"M33.5,14.5c3.34,2.07,8.64,8.5,9.48,11.72","type":"㇔"},{"order":2,"d":"M72.67,12c0.26,1.14,0.07,2.23-0.52,3.19c-2.12,3.41-6.02,8.65-8.6,11.31","type":"㇒"},{"order":3,"d":"M13.38,33.24c2.63,0.72,7.46,0.94,10.08,0.72c21.67-1.83,39.8-3.58,62.68-4.61c4.37-0.2,7.01,0.34,9.2,0.7","type":"㇐"},{"order":4,"d":"M24.65,45.46c1.1,1.29,1.63,2.92,1.63,4.17c0,3.05,0.1,28.65,0.08,40.62c0,3.23-0.03,5.46-0.1,6","type":"㇑"},{"order":5,"d":"M27.01,46.8c2.3-0.41,13.37-2.3,17.2-2.9c2.2-0.34,3.51,1.1,3.51,3.24c0,1.02-0.16,30.82-0.16,44.63c0,5.48-3.79,2.98-5.93,0.53","type":"㇆a"},{"order":6,"d":"M27.65,60.01c5.72-0.76,13.63-1.81,18.59-2.32","type":"㇐a"},{"order":7,"d":"M27.57,73.47c4.41-0.51,13.3-1.54,18.4-1.89","type":"㇐a"},{"order":8,"d":"M62.27,47.58c1.2,1.2,1.76,2.67,1.76,4.58c0,8.93-0.01,15.1-0.09,18.59c-0.04,1.49-0.09,2.76-0.16,4.05","type":"㇑"},{"order":9,"d":"M78.85,39.25c1.26,1.26,2.01,2.88,2.01,5.02c0,14.56-0.01,42.91-0.01,47.87c0,8.62-5.96,1-7.46-0.25","type":"㇚"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('北', 5, 2, 5, '匕', array['匕']::text[], array['ホク']::text[], array['きた']::text[], array['north']::text[], '[{"order":1,"d":"M13.25,48.75c2.61,0.5,3.52,0.51,6.12,0.25c3.76-0.38,14.13-3.38,17.63-3.75","type":"㇐c"},{"order":2,"d":"M37.25,21.5c1.19,1.19,2,3.25,2,4.75c0,1,0.25,48,0.25,50.75","type":"㇑a"},{"order":3,"d":"M12.75,88.75c1.88,1.12,4.29,0.87,6.5-0.25C32.5,81.75,36.5,80,43.5,76.25","type":"㇀"},{"order":4,"d":"M90.25,33c-0.25,1.75-1.13,3.26-2.19,4.07C82.12,41.62,73.75,46.5,65,49.75","type":"㇒"},{"order":5,"d":"M60.37,19.5c1.38,1.5,1.91,3.25,1.91,5.3c0,1.12-0.28,33.71-0.28,47.7c0,14,2,15.75,17.25,15.75c15.5,0,16.5-1.5,16.5-12.49","type":"㇟"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('十', 5, 1, 2, '十', '{}'::text[], array['ジュウ', 'ジッ', 'ジュッ']::text[], array['とお', 'と', 'そ']::text[], array['ten']::text[], '[{"order":1,"d":"M11.88,50.98c3.18,0.89,6.62,0.61,9.87,0.35c19.92-1.58,45.23-4.76,63.38-5.82c3.85-0.23,7.23-0.07,11,0.56","type":"㇐"},{"order":2,"d":"M52.22,11.63c1.4,1.4,2.2,3.96,2.2,6.26c0,1.13-0.03,51.22-0.19,73.41c-0.03,3.96-0.06,6.83-0.08,8.08","type":"㇑"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('千', 5, 1, 3, null, array['丿', '十']::text[], array['セン']::text[], array['ち']::text[], array['thousand']::text[], '[{"order":1,"d":"M70.38,10.17c-0.13,1.58-0.83,2.64-2.17,3.67c-5.71,4.41-21.46,11.91-41.57,16.82","type":"㇒"},{"order":2,"d":"M12.13,50.83c3.36,0.94,7.21,0.75,10.63,0.49c17.76-1.34,37.63-4.16,66.24-4.94c3.08-0.08,6.08-0.14,9.13,0.38","type":"㇐"},{"order":3,"d":"M54.56,25.25c1.03,1.03,2.01,3,2.01,5.18c0,0.9-0.07,46.38-0.19,63.58c-0.02,2.93-0.04,5.04-0.06,5.99","type":"㇑"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('午', 5, 2, 4, null, array['丿', '干', '十']::text[], array['ゴ']::text[], array['うま']::text[], array['noon', 'sign of the horse', '11AM-1PM', 'seventh sign of Chinese zodiac']::text[], '[{"order":1,"d":"M37.5,9.14c0.06,0.7,0.22,1.85-0.11,2.83C35.25,18.25,27,29.62,17.5,39","type":"㇒"},{"order":2,"d":"M32.13,27.28c2.75,0.09,4.3-0.07,5.82-0.21c12.92-1.2,20.78-2.82,33.1-4.68c2.49-0.38,4.69-0.24,5.95,0.03","type":"㇐"},{"order":3,"d":"M13.88,54.53c3,0.72,7.23,0.71,9.74,0.46c19.64-1.99,42.64-4.99,63-6.16c4.22-0.24,6.77,0.22,8.89,0.45","type":"㇐"},{"order":4,"d":"M53.06,28.13c1.03,1.03,1.79,2.37,1.79,4.33c0,0.88-0.02,44.17-0.13,61.04c-0.02,2.88-0.03,4.96-0.05,5.88","type":"㇑"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('半', 5, 2, 5, null, array['丶', '二', '十']::text[], array['ハン']::text[], array['なか.ば']::text[], array['half', 'middle', 'odd number', 'semi-', 'part-']::text[], '[{"order":1,"d":"M26.02,22.58c3.9,2.41,10.07,9.89,11.04,13.63","type":"㇔"},{"order":2,"d":"M82.75,18.75c0.16,1.19-0.39,2.25-1.01,3.2c-2.57,3.96-7.16,8.76-12.62,12.92","type":"㇒"},{"order":3,"d":"M28.3,48.57c1.78,0.38,5.07,0.21,6.83,0.03c10.62-1.09,29.12-2.99,38.5-3.67c2.97-0.22,4.75-0.17,6.24,0.02","type":"㇐"},{"order":4,"d":"M13.5,67.22c2.25,0.91,6.85,1.03,9.22,0.78c18.28-1.87,40.4-3.58,62.61-4.38c4-0.14,6.41,0.25,8.42,0.52","type":"㇐"},{"order":5,"d":"M52.67,11.5c1.23,1.23,1.85,3.17,1.85,4.4c0,7.6,0.1,54.35,0.1,75.1c0,3.18-0.07,5.46-0.11,6.5","type":"㇑"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('南', 5, 2, 9, '十', array['十', '冂', '干']::text[], array['ナン', 'ナ']::text[], array['みなみ']::text[], array['south']::text[], '[{"order":1,"d":"M27.38,28.25c1.82,0.38,4.2,0.45,7.22,0.2c11.52-0.95,28.37-3.2,40.58-3.7c3.03-0.12,4.92-0.23,6.82,0","type":"㇐"},{"order":2,"d":"M52.35,10.75c0.95,0.95,1.55,2.86,1.55,3.96c0,7.3,0,19.47,0,28.54","type":"㇑a"},{"order":3,"d":"M20.25,45.75c1.25,1.25,1.89,2.74,2,5c0.19,4.06,0.83,27.03,1.12,37.99c0.08,3.23,0.13,5.48,0.13,6.01","type":"㇑"},{"order":4,"d":"M22.78,47.6c16.31-1.76,59.32-6.35,60.97-6.35c5,0,6.25,1.62,6.25,6.75c0,5.25-0.25,37.3-0.25,43.05c0,7.7-3.5,6.45-9.5,0.95","type":"㇆a"},{"order":5,"d":"M38.5,49.38c2.58,1.74,6.66,7.14,7.31,9.84","type":"㇔"},{"order":6,"d":"M66.25,45.5c0.05,0.89-0.07,1.75-0.37,2.59c-0.8,2.73-2.75,6.92-5.26,9.66","type":"㇒"},{"order":7,"d":"M34.78,61.67c1.81,0.39,4.55,0.55,6.36,0.39c9.11-0.8,18.63-1.54,27.63-2.39c2.99-0.28,4.83-0.32,6.33-0.12","type":"㇐"},{"order":8,"d":"M33.13,74.19c1.81,0.49,4.55,0.83,6.38,0.74c10.73-0.56,22.66-1.94,31.04-2.66c3-0.26,4.82-0.02,6.33,0.23","type":"㇐"},{"order":9,"d":"M53.5,62.5c0.75,0.75,1,2.14,0.99,3.5c-0.04,6.22-0.15,18.46-0.21,25.26c-0.02,2.19-0.03,3.81-0.03,4.49","type":"㇑"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('友', 5, 2, 4, '又', array['𠂇', '又']::text[], array['ユウ']::text[], array['とも']::text[], array['friend']::text[], '[{"order":1,"d":"M17.88,37.23c2.13,0.54,5.78,0.58,7.89,0.29c17.48-2.39,35.98-4.39,54.65-5.48c3.54-0.21,5.68,0.01,7.46,0.28","type":"㇐"},{"order":2,"d":"M48.22,14.14c0.53,2.11,0.53,4.3,0.31,6.73C47,38,33,72.5,15.5,85.25","type":"㇒"},{"order":3,"d":"M42.66,54.86c1.09,0.27,2.51,0.28,3.59,0.14c6.88-0.88,16.62-3.25,22.43-4.88c3.45-0.97,4.6,1.45,3.11,4.55C66.5,65.62,48.12,87.75,24,96.5","type":"㇇"},{"order":4,"d":"M41.25,63.5c5.15,0.45,27.5,18.62,40.93,26.36c3.2,1.84,6.65,3.76,10.32,4.39","type":"㇏"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('右', 5, 1, 5, '口', array['丆', '口']::text[], array['ウ', 'ユウ']::text[], array['みぎ']::text[], array['right']::text[], '[{"order":1,"d":"M53.5,21.5c0.62,1.12,0.69,2.23,0.25,4C49.62,42,39.5,61,25.25,74.25","type":"㇒"},{"order":2,"d":"M13,42.15c1.9,0.56,5.9,0.52,7.79,0.34c23.41-2.24,49.76-5.74,67.67-6.3c3.24-0.1,6.45,0.31,9.17,0.81","type":"㇐"},{"order":3,"d":"M41.75,66.5c0.75,0.75,1.35,1.93,1.54,2.95c0.94,5,2.38,16.66,3.07,22.76c0.24,2.15,0.39,2.8,0.39,3.54","type":"㇑"},{"order":4,"d":"M43.25,68c5.25-0.5,29.75-3.25,37-3.75c1.75-0.12,3.24,1.52,3,2.75c-1,5.12-3.38,18-4.5,23.25","type":"㇕b"},{"order":5,"d":"M47,93.25c5.79-0.2,19.51-1.58,28.25-2.23c2.21-0.17,4.18-0.27,5.75-0.27","type":"㇐b"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('名', 5, 1, 6, null, array['夕', '口']::text[], array['メイ', 'ミョウ']::text[], array['な', '-な']::text[], array['name', 'noted', 'distinguished', 'reputation']::text[], '[{"order":1,"d":"M54.2,12.64c0.3,1.61-0.07,2.99-0.69,4.24c-3.49,7.13-13.28,19.29-25.96,27.54","type":"㇒"},{"order":2,"d":"M53.25,24.16c0.88,0.47,1.95,0.5,3.28,0.37c4.37-0.43,11.99-2.47,17.81-4.1c4.18-1.17,5.46,1.02,4.41,3.51C72.25,39.38,43.88,69.62,16,77.5","type":"㇇"},{"order":3,"d":"M43.62,40.88c3.62,2,8,6,9.68,9.58","type":"㇔"},{"order":4,"d":"M42,67.81c0.91,0.91,1.62,2.19,1.83,3.33c0.5,2.82,2.15,14.38,3.05,20.86c0.3,2.12,0.52,3.7,0.59,4.25","type":"㇑"},{"order":5,"d":"M44.53,69.52c10.82-1.38,32.39-4.4,38.01-4.53c2.76-0.06,4.08,1.63,3.25,4.64c-1.13,4.06-3.52,14.04-4.64,20.36","type":"㇕b"},{"order":6,"d":"M47.99,93.99c7.26-0.61,19.65-1.61,29.54-2.37c2.19-0.17,4.24-0.28,6.04-0.31","type":"㇐b"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('四', 5, 1, 5, '囗', array['囗', '儿', '丿']::text[], array['シ']::text[], array['よ', 'よ.つ', 'よっ.つ', 'よん']::text[], array['four']::text[], '[{"order":1,"d":"M14.5,31.48c1.51,1.51,2.25,3.27,2.53,5.2c1.14,7.9,2.61,25.18,4.39,40.83c0.29,2.55,0.34,3.81,0.64,6.24","type":"㇑"},{"order":2,"d":"M17.85,34.04c21.65-1.92,51.52-3.92,67.82-4.3c4.85-0.11,6.31,2.62,6.04,5.38c-0.9,9.02-4.17,28.29-6.41,39.62c-0.49,2.49-0.94,4.6-1.3,6.13","type":"㇕a"},{"order":3,"d":"M40.5,36c0.08,0.64,0.12,1.65-0.16,2.57c-2.22,7.3-5.1,14.55-13.35,22.68","type":"㇒"},{"order":4,"d":"M59.75,34.25c0.8,1.05,1.44,2.29,1.49,3.92c0.11,3.62,0.05,7.05,0.05,9.89c0,6.94,0.71,7.54,9.47,7.54c4.99,0,8.86-0.72,10.25-1.72","type":"㇟a"},{"order":5,"d":"M22.73,79.32c13.77-0.57,43.64-1.8,61.18-2.08","type":"㇐a"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('国', 5, 2, 8, '囗', array['囗', '玉', '王', '丶']::text[], array['コク']::text[], array['くに']::text[], array['country']::text[], '[{"order":1,"d":"M19,16.82c1.09,1.09,1.61,2.51,1.61,4.41c0,14.65-0.22,44.9-0.22,71.53c0,1.95-0.06,3.86-0.09,5.75","type":"㇑"},{"order":2,"d":"M21.52,18.67C41.38,16.75,74.03,13.5,85,13.5c3.38,0,5,1.85,5,5.25c0,15.36-0.04,47.89-0.08,70.62c0,1.68,0,3.31,0,4.88","type":"㇕a"},{"order":3,"d":"M35.12,33.88c1.32,0.28,4.2,0.44,5.51,0.28c10.47-1.29,20.62-2.54,28.62-3.13c2.02-0.15,3.88-0.19,5.56,0.04","type":"㇐"},{"order":4,"d":"M52.8,34.89c0.96,0.97,1.47,2.48,1.47,3.81c0,3.99-0.13,24.74-0.09,33.55","type":"㇑a"},{"order":5,"d":"M37.58,52.16c1.79,0.22,3.41,0.14,5.36-0.08c7.56-0.83,17.56-1.99,25.38-2.8c1.25-0.13,4.02-0.15,5.89,0.17","type":"㇐"},{"order":6,"d":"M31.08,75.14c1.54,0.36,3.85,0.28,5.19,0.16c9.98-0.92,25.85-2.67,37.03-3.54c2.15-0.17,5.04-0.18,6.12,0.13","type":"㇐"},{"order":7,"d":"M67.75,56.62c3,1.75,6.12,5.12,8,8.38","type":"㇔"},{"order":8,"d":"M21.5,93.01c14.25-0.51,48.38-1.89,67-2.51","type":"㇐a"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('土', 5, 1, 3, '土', '{}'::text[], array['ド', 'ト']::text[], array['つち']::text[], array['soil', 'earth', 'ground', 'Turkey']::text[], '[{"order":1,"d":"M26.63,50.89c1.63,0.4,4.64,0.6,6.26,0.4C43.5,50,62.12,48,75.66,46.92c2.71-0.22,4.36,0.19,5.72,0.39","type":"㇐"},{"order":2,"d":"M52.17,17.37c1.17,1.17,2.02,3.13,2.02,4.64c0,10.25,0.14,61.06,0.14,63.36","type":"㇑a"},{"order":3,"d":"M15.38,87.73c2.12,0.54,6.01,0.73,8.12,0.54C46,86.25,69,84.62,90.34,83.79c3.53-0.14,5.65,0.26,7.41,0.53","type":"㇐"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('外', 5, 2, 5, '夕', array['夕', '卜']::text[], array['ガイ', 'ゲ']::text[], array['そと', 'ほか', 'はず.す', 'はず.れる', 'と-']::text[], array['outside']::text[], '[{"order":1,"d":"M35.44,15.75c0.53,1.77,0.62,3.56,0.13,5.33C33.25,29.5,26.75,44.75,16.5,55","type":"㇒"},{"order":2,"d":"M36.72,28.81c1.47,0.25,3.12,0.16,4.56-0.14c3.52-0.72,5.83-1.04,9.45-2.2c3.61-1.17,4.39,1.7,3.77,3.54c-5.46,16.06-22.18,50.32-39.75,58.5","type":"㇇"},{"order":3,"d":"M27.5,47c3.71,1.68,9.57,6.89,10.5,9.5","type":"㇔"},{"order":4,"d":"M65.56,12.13c1.09,1.09,1.76,2.87,1.76,5.25c0,0.78-0.07,54.62-0.19,73.62c-0.02,3.16-0.04,5.33-0.06,6.13","type":"㇑"},{"order":5,"d":"M71.5,42.5c7.85,3.75,20.29,15.42,22.25,21.25","type":"㇔"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('大', 5, 1, 3, '大', '{}'::text[], array['ダイ', 'タイ']::text[], array['おお-', 'おお.きい', '-おお.いに']::text[], array['large', 'big']::text[], '[{"order":1,"d":"M19.38,48.25c1.49,0.51,5.03,0.89,7.6,0.49C41.12,46.5,63,43,77.19,42.44c2.7-0.11,4.87-0.06,7.31,0.33","type":"㇐"},{"order":2,"d":"M49.5,18c0.88,2.12,1.03,4.16,0.99,6.32C50,57,37.75,81.12,18,91.75","type":"㇒"},{"order":3,"d":"M49.5,46c9,10.5,28.5,36.25,37.49,43.28c3.06,2.39,5.62,3.75,7.01,3.97","type":"㇏"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('天', 5, 1, 4, null, array['一', '大']::text[], array['テン']::text[], array['あまつ', 'あめ', 'あま-']::text[], array['heavens', 'sky', 'imperial']::text[], '[{"order":1,"d":"M21.63,24.83c1.81,0.46,5.14,0.4,6.94,0.21c14.55-1.53,35.18-4.16,50.1-5.25c3.01-0.22,4.83,0.22,6.34,0.45","type":"㇐"},{"order":2,"d":"M25.31,51.64c2.09,0.31,3.47,0.4,5.94,0.11c10.62-1.25,35.88-4.38,45.96-4.93c1.74-0.1,3.62,0.03,5.99,0.45","type":"㇐"},{"order":3,"d":"M50.32,26c0.68,1,1.3,3.43,1.29,5.37c-0.24,30.51-14.86,50.88-33.86,60.25","type":"㇒"},{"order":4,"d":"M50.1,51.39C58.71,60,75.07,78.48,86.59,87.05c2.33,1.73,4.41,3.08,7.91,4.2","type":"㇏"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('女', 5, 1, 3, '女', '{}'::text[], array['ジョ', 'ニョ', 'ニョウ']::text[], array['おんな', 'め']::text[], array['woman', 'female']::text[], '[{"order":1,"d":"M53.21,18.37c0.54,2.13,0.26,3.41-0.25,5.25C50.38,33,42.62,52.75,35.75,64c-1.39,2.27-1,3.5,1,3.5c11.63,0,28.46,7.48,38.83,16.41c2.56,2.21,4.68,4.51,6.17,6.84","type":"㇛"},{"order":2,"d":"M69.62,42.18c0.5,1.7,0.63,3.57-0.01,5.93C65.93,61.8,54.61,81.6,27,91.75","type":"㇒"},{"order":3,"d":"M13.88,50.43c3.48,1.39,7.26,0.85,10.88,0.53c19.52-1.7,42.04-4.08,60.61-4.63c3.66-0.11,7.21-0.1,10.62,1.42","type":"㇐"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('子', 5, 1, 3, '子', '{}'::text[], array['シ', 'ス', 'ツ']::text[], array['こ', '-こ', 'ね']::text[], array['child', 'sign of the rat', '11PM-1AM', 'first sign of Chinese zodiac']::text[], '[{"order":1,"d":"M33.28,19.04c1.84,0.71,3.7,0.86,5.4,0.63c4.95-0.67,27.95-4.58,29.86-4.92c3.46-0.62,4.06,1.36,2.11,3.58c-1.95,2.22-11.41,13.17-16.35,17.19","type":"㇖"},{"order":2,"d":"M52.48,37.74c6.42,2.97,11.75,30.73,5.24,52.57c-2.8,9.38-8.09,2.96-10.47,0.99","type":"㇁"},{"order":3,"d":"M12.25,51.48c3.75,1.14,8.79,1.03,12.48,0.49c16.77-2.47,42.86-5.84,58.53-6.75c4.26-0.25,9.11-0.34,13.11,0.57","type":"㇐"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('学', 5, 1, 8, '子', array['⺍', '冖', '子']::text[], array['ガク']::text[], array['まな.ぶ']::text[], array['study', 'learning', 'science']::text[], '[{"order":1,"d":"M29.5,17.25c3.5,3,6.5,7.25,7.75,9.75","type":"㇔"},{"order":2,"d":"M49,12c1.25,2,4.75,8.25,5.25,11.5","type":"㇔"},{"order":3,"d":"M75,11c0.25,1.75-0.12,2.75-0.75,4.25c-1.29,3.1-4.25,7.38-6.5,9.75","type":"㇒"},{"order":4,"d":"M21.25,33.75c-0.12,4.75-2,12.5-3.75,16.25","type":"㇔"},{"order":5,"d":"M23.5,36.5c17-1.62,42.38-5.5,60-5.75c9.5-0.13,4.12,5.12,0,9","type":"㇖b"},{"order":6,"d":"M37.25,46.5c1,0.25,3.75,0.25,5.5-0.25s18.25-4,20-4s2.75,0.75,1,2.25S54.5,53.5,53,54.75","type":"㇖"},{"order":7,"d":"M50.75,55.75c4,8.75,7.18,24.67,1.75,38c-2.75,6.75-7.75,1.25-9.75-2","type":"㇁"},{"order":8,"d":"M15.75,67.75c1.75,1,4.64,1.36,7.5,1c15.88-2,44.43-6.25,61.37-5.5c2.5,0.11,4.72,0.25,6.39,1","type":"㇐"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('小', 5, 1, 3, '小', '{}'::text[], array['ショウ']::text[], array['ちい.さい', 'こ-', 'お-', 'さ-']::text[], array['little', 'small']::text[], '[{"order":1,"d":"M54.71,18.37c1.4,1.4,2.26,3.13,2.26,5.77c0,14.56-0.26,54.91-0.26,59.87c0,11.25-7.21,1.5-8.71,0.25","type":"㇚"},{"order":2,"d":"M31.95,47.68c0.17,0.82,0.1,1.72-0.34,2.9C29.5,56.38,24.38,66.25,16.75,73","type":"㇒"},{"order":3,"d":"M80.96,47.12C86.62,52,95.25,64.62,97,72","type":"㇔"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('山', 5, 1, 3, '山', '{}'::text[], array['サン', 'セン']::text[], array['やま']::text[], array['mountain']::text[], '[{"order":1,"d":"M52.49,15.5c1.38,1.38,2.26,3.5,2.26,5.75c0,0.75-0.22,58.3-0.25,59.25","type":"㇑a"},{"order":2,"d":"M21.49,54.5c0.88,0.88,1.39,2.25,1.26,3.75c-0.58,6.99-1,16-2.5,23c-0.7,3.26,0.11,4,2,3.75c17-2.25,47.12-5.12,65.5-6","type":"㇄a"},{"order":3,"d":"M89.24,49c0.94,0.94,1.64,2.38,1.51,4.25c-0.25,3.68-1.83,20.3-2.55,28.77c-0.22,2.64-0.39,4.51-0.45,4.98","type":"㇑"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('川', 5, 1, 3, '川', '{}'::text[], array['セン']::text[], array['かわ']::text[], array['stream', 'river', 'river or three-stroke river radical (no. 47)']::text[], '[{"order":1,"d":"M27.22,25.68c0.91,1.57,1.18,3.45,1.19,5.37C28.5,43.5,28.5,69,17.39,84.15","type":"㇒"},{"order":2,"d":"M53.75,23.63c0.94,0.94,1.41,2.37,1.41,3.9c0,0.58-0.01,28.48-0.08,41.71c-0.02,3.31-0.04,5.74-0.06,6.63","type":"㇑"},{"order":3,"d":"M85.56,15.63c1.09,1.09,1.76,2.62,1.76,4.25c0,0.74,0.23,46.86,0.09,66.12c-0.03,4.31-0.06,7.61-0.09,8.63","type":"㇑"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('左', 5, 1, 5, '工', array['工']::text[], array['サ', 'シャ']::text[], array['ひだり']::text[], array['left']::text[], '[{"order":1,"d":"M20.75,40.17c2.95,0.49,5.68,0.29,8.64-0.05c14.5-1.68,29.75-4.47,47.22-5.96c2.83-0.24,5.87-0.58,8.64,0.26","type":"㇐"},{"order":2,"d":"M55.48,12.5c0.27,1.57,0.21,4.18-0.29,5.93C46.59,48.64,32.07,74.14,11.25,91","type":"㇒"},{"order":3,"d":"M43.25,64.59c1.25,0.29,2.38,0.29,3.86,0.17c4.86-0.37,17.91-2.17,26.92-3.77c1.88-0.33,3.97-0.5,5.97-0.11","type":"㇐"},{"order":4,"d":"M58.54,66.75c1.04,1.04,1.91,2.62,1.91,4.03c0,6.84,0.04,13.22,0.04,18.72","type":"㇑a"},{"order":5,"d":"M28.5,92.25c2.76,0.84,5.92,0.51,8.75,0.34c14.54-0.9,32.08-2.65,48.13-3.26c3.25-0.12,6.38-0.17,9.49,0.93","type":"㇐"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('年', 5, 1, 6, null, array['丿', '干', '十']::text[], array['ネン']::text[], array['とし']::text[], array['year', 'counter for years']::text[], '[{"order":1,"d":"M40.01,11.89c0.24,1.61-0.01,2.86-0.84,4.46c-2.53,4.84-6.91,11.4-15.86,19.62","type":"㇒"},{"order":2,"d":"M39.13,23.62c2.25,0.38,4.4,0.18,5.79,0.03c11.7-1.27,21.33-2.9,33.22-4.07c2.3-0.23,4.2,0,5.35,0.26","type":"㇐"},{"order":3,"d":"M30.13,43.59c1.36,0.33,3.87,0.46,5.21,0.33c10.91-1.05,28.53-3.42,40.78-4.26c2.26-0.15,3.63,0.16,4.76,0.32","type":"㇐"},{"order":4,"d":"M33.75,44.5c1,1.25,1,1.97,1.01,3.5C34.8,52.33,35,65.29,35,66.25","type":"㇑a"},{"order":5,"d":"M13.88,67.74c1.97,0.47,5.61,0.66,7.57,0.47c20.21-2.03,36.35-4.62,66.65-5.31c3.29-0.08,5.26,0.22,6.91,0.46","type":"㇐"},{"order":6,"d":"M56.56,25.46c1.12,1.12,1.79,3.54,1.79,4.94c0,0.89-0.05,44.26-0.13,61.6c-0.01,3.12-0.03,5.39-0.05,6.38","type":"㇑"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('後', 5, 2, 9, '彳', array['彳', '亻', '幺', '夂']::text[], array['ゴ', 'コウ']::text[], array['のち', 'うし.ろ', 'うしろ', 'あと', 'おく.れる']::text[], array['behind', 'back', 'later']::text[], '[{"order":1,"d":"M34.25,18.38c0,1.3-0.24,2.26-0.93,3.05c-3.57,4.07-8.94,8.7-15.91,13.39","type":"㇒"},{"order":2,"d":"M38.75,36.62c0.14,1.32-0.42,2.67-1.13,3.79c-3.45,5.4-11.43,14.17-22.37,22.71","type":"㇒"},{"order":3,"d":"M28.4,54.36c0.81,0.81,1.38,2.02,1.38,3.28c0,0.68,0.03,25.57-0.07,35.86c-0.02,1.74-0.04,3.05-0.05,3.75","type":"㇑"},{"order":4,"d":"M61.16,12.62c0.29,1.07,0.21,2.43-0.39,3.54c-2.52,4.6-6.1,9.01-9.88,12.93c-1.01,1.05-1.26,2.17,0,2.68c2.96,1.19,6.3,3.11,8.88,5.07","type":"㇜"},{"order":5,"d":"M76.35,20.12c0.27,1.25-0.3,2.56-1,3.31c-7.6,8.19-16.6,16.57-26.61,25.32c-1.25,1.1-0.74,1.76,0.74,1.41C55.72,48.69,74.5,44.4,82.5,43","type":"㇜"},{"order":6,"d":"M77.88,36.25c3.66,2.21,9.46,9.07,10.38,12.5","type":"㇔"},{"order":7,"d":"M57.75,53c0.09,1.13,0.02,2.27-0.4,3.33c-2.2,5.51-7.08,13.22-15.6,20.92","type":"㇒"},{"order":8,"d":"M59.31,59.82c1.17,0.13,2.31,0.02,3.29-0.09c2.65-0.29,9.84-1.39,13.62-2.29c2.59-0.62,3.24,0.68,2.67,2.4C75.25,70.75,59.25,88.88,43.02,96.5","type":"㇇"},{"order":9,"d":"M54.75,67.5c2.52,0,19.5,15.75,31.17,24.23c2.31,1.68,4.74,3.38,7.58,4.01","type":"㇏"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('日', 5, 1, 4, '日', '{}'::text[], array['ニチ', 'ジツ']::text[], array['ひ', '-び', '-か']::text[], array['day', 'sun', 'Japan', 'counter for days']::text[], '[{"order":1,"d":"M31.5,24.5c1.12,1.12,1.74,2.75,1.74,4.75c0,1.6-0.16,38.11-0.09,53.5c0.02,3.82,0.05,6.35,0.09,6.75","type":"㇑"},{"order":2,"d":"M33.48,26c0.8-0.05,37.67-3.01,40.77-3.25c3.19-0.25,5,1.75,5,4.25c0,4-0.22,40.84-0.23,56c0,3.48,0,5.72,0,6","type":"㇕a"},{"order":3,"d":"M34.22,55.25c7.78-0.5,35.9-2.5,44.06-2.75","type":"㇐a"},{"order":4,"d":"M34.23,86.5c10.52-0.75,34.15-2.12,43.81-2.25","type":"㇐a"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('時', 5, 2, 10, '日', array['日', '寺', '土', '寸']::text[], array['ジ']::text[], array['とき', '-どき']::text[], array['time', 'hour']::text[], '[{"order":1,"d":"M16,29.84c0.75,0.66,1.21,1.62,1.21,3.07c0,1.18-0.16,30.08-0.21,40.85c-0.01,2.42-0.02,3.95-0.02,4.08","type":"㇑"},{"order":2,"d":"M17.78,30.74c4.65-0.63,16.12-2.07,17.6-2.25c1.52-0.18,3,1.5,2.88,2.57c-0.24,2.17-0.36,24.9-0.35,40.79c0,1.63-0.12,3.35-0.12,4.43","type":"㇕a"},{"order":3,"d":"M18.75,52c4.5-0.75,13.5-2.12,18.22-2.35","type":"㇐a"},{"order":4,"d":"M17.8,74.52c6.2-0.92,11.45-1.89,18.94-2.7","type":"㇐a"},{"order":5,"d":"M51.44,29.03c1.37,0.44,3.63,0.34,5,0.19c9.79-1.09,16.34-2.34,25.62-3.08c2.27-0.18,3.9-0.04,5.04,0.18","type":"㇐"},{"order":6,"d":"M67.59,11.37c0.89,0.9,1.59,2.24,1.59,3.75c0,8.39,0.03,27.02,0.03,27.6","type":"㇑a"},{"order":7,"d":"M45.38,45.35c1.49,0.44,4.21,0.59,5.71,0.44c11.29-1.16,25.66-3.29,39.2-3.99c2.48-0.13,3.97,0.21,5.21,0.43","type":"㇐"},{"order":8,"d":"M46,60.99c1.43,0.46,4.04,0.58,5.49,0.46c12.01-1.07,26.89-3.07,39.07-3.89c2.38-0.16,4.41,0.22,5.6,0.44","type":"㇐"},{"order":9,"d":"M78.07,46.08c1.11,1.11,1.66,2.56,1.71,5.06c0.23,12.03-0.09,34.43-0.09,38.52c0,9.83-5.42,2.19-7.66-0.04","type":"㇚"},{"order":10,"d":"M56.75,70.38c2.87,1.76,6.55,6.38,7.27,9.12","type":"㇔"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('書', 5, 2, 10, null, array['聿', '⺕', '丨', '日']::text[], array['ショ']::text[], array['か.く', '-が.き', '-がき']::text[], array['write']::text[], '[{"order":1,"d":"M30.74,20.63c2.01,0.49,3.84,0.58,5.91,0.39c9.45-0.89,28.54-2.97,37.54-3.64c2.92-0.22,4.18,1.24,3.66,3.55c-0.4,1.76-2.56,9.62-3.88,16.56","type":"㇕c"},{"order":2,"d":"M11.89,32.34c3.17,0.66,5.87,0.47,9.58,0.19c20.16-1.52,48.41-3.9,67.91-4.64c4.08-0.16,7.07,0.26,8.91,0.59","type":"㇐"},{"order":3,"d":"M29.86,41.38c1.64,0.49,3.39,0.52,4.84,0.44c9.67-0.57,27.55-2.07,37.43-2.85c1.93-0.15,3.14-0.08,4.59,0.07","type":"㇐"},{"order":4,"d":"M30.04,52.06c1.47,0.26,3.65,0.54,5.12,0.43c12.34-0.98,25.59-2.23,36.78-3.31c2.43-0.23,4.41-0.19,5.63-0.07","type":"㇐"},{"order":5,"d":"M17,63.44c2,0.58,5.67,0.57,7.66,0.41c20.78-1.7,42.92-3.93,61.09-4.48c3.33-0.1,5.33,0.15,6.99,0.42","type":"㇐"},{"order":6,"d":"M52.69,9.52c1.33,1.33,1.95,2.98,1.95,4.71c0,5.67,0.22,33.72,0.31,45.77","type":"㇑a"},{"order":7,"d":"M31.25,71.75c0.43,0.46,1.24,1.44,1.43,2.7c1.11,7.42,2.22,14.33,3.18,20.74c0.18,1.2,0.34,2.38,0.49,3.57","type":"㇑"},{"order":8,"d":"M33.75,73.75c14.98-2.05,36.1-3.71,44.41-4.26c3.33-0.22,5.09,1.76,4.6,4.33c-0.99,5.22-2.01,11.55-3.81,19.41c-0.3,1.31-0.74,2.55-1.15,3.72","type":"㇕a"},{"order":9,"d":"M35.5,83.75C46.79,83.03,65.75,81.5,80.25,81","type":"㇐a"},{"order":10,"d":"M37.25,95.25c10.7-0.68,26.5-1.38,40.5-2","type":"㇐a"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('月', 5, 1, 4, '月', '{}'::text[], array['ゲツ', 'ガツ']::text[], array['つき']::text[], array['month', 'moon']::text[], '[{"order":1,"d":"M34.25,16.25c1,1,1.48,2.38,1.5,4c0.38,33.62,2.38,59.38-11,73.25","type":"㇓"},{"order":2,"d":"M36.25,19c4.12-0.62,31.49-4.78,33.25-5c4-0.5,5.5,1.12,5.5,4.75c0,2.76-0.5,49.25-0.5,69.5c0,13-6.25,4-8.75,1.75","type":"㇆a"},{"order":3,"d":"M37.25,38c10.25-1.5,27.25-3.75,36.25-4.5","type":"㇐a"},{"order":4,"d":"M37,58.25c8.75-1.12,27-3.5,36.25-4","type":"㇐a"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('木', 5, 1, 4, '木', '{}'::text[], array['ボク', 'モク']::text[], array['き', 'こ-']::text[], array['tree', 'wood']::text[], '[{"order":1,"d":"M19.5,39.86c2.45,0.57,5.23,0.8,8.04,0.57C40.75,39.38,63,36.5,79.78,36.15c2.8-0.06,4.54,0.1,7.34,0.5","type":"㇐"},{"order":2,"d":"M51.75,10.5c1.19,1.19,2,3,2,5c0,8.65,0,55.15-0.14,74.75c-0.03,4.19-0.07,7.15-0.11,8.25","type":"㇑"},{"order":3,"d":"M50.75,39.5c0,1.12-0.61,2.44-1.42,3.95C41.75,57.5,26.7,73.93,15.75,80.25","type":"㇒"},{"order":4,"d":"M54.5,39c4.62,6,23,25.75,31.76,34.61c2.27,2.29,4.61,4.39,7.49,5.64","type":"㇏"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('本', 5, 1, 5, null, array['木', '丨']::text[], array['ホン']::text[], array['もと']::text[], array['book', 'present', 'main', 'origin', 'true', 'real', 'counter for long cylindrical things']::text[], '[{"order":1,"d":"M20.5,33.5c1.93,0.62,4.91,1.07,8.1,0.75C42.43,32.88,66,30.75,79.64,30c3.2-0.18,7.22,0.25,9.23,0.5","type":"㇐"},{"order":2,"d":"M52.1,11.12c1.25,1.25,2.05,3.23,2.05,4.99c0,0.84,0,57.16-0.02,76.76c-0.01,3.96-0.01,6.42-0.02,6.62","type":"㇑"},{"order":3,"d":"M51.75,33.5c0,1-0.41,2.22-1.29,3.88C43.62,50.25,30.12,65.5,13.25,75.5","type":"㇒"},{"order":4,"d":"M54.75,35.5c4.92,5.74,23.48,23.33,32.85,31.27c2.58,2.18,5.16,4.41,8.52,5.23","type":"㇏"},{"order":5,"d":"M33.88,73.92c1.5,0.46,2.74,0.75,5.3,0.59c9.95-0.63,21.2-2.13,27.96-2.95c1.93-0.23,3.62-0.31,6-0.02","type":"㇐"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('来', 5, 2, 7, null, array['米', '木', '丿']::text[], array['ライ', 'タイ']::text[], array['く.る', 'きた.る', 'きた.す', 'き.たす', 'き.たる', 'き', 'こ']::text[], array['come', 'due', 'next', 'cause', 'become']::text[], '[{"order":1,"d":"M25.54,28.33c1.61,0.39,4.58,0.53,6.19,0.39c16.32-1.46,27.01-3.46,43.69-3.67c2.69-0.03,4.31,0.18,5.65,0.38","type":"㇐"},{"order":2,"d":"M30.12,37.62c2.85,2.07,7.16,7.91,7.88,11.12","type":"㇔"},{"order":3,"d":"M74.52,33c0.08,0.98-0.11,1.9-0.58,2.77c-1.33,3.04-4.7,7.77-9.06,10.86","type":"㇒"},{"order":4,"d":"M16.62,57c2.28,0.5,4.9,0.74,8.42,0.5c14.81-1,39.08-3.5,58.03-4.25c3.54-0.14,6.33,0.25,8.55,0.5","type":"㇐"},{"order":5,"d":"M51.67,10.75c1.33,1,2.18,2.75,2.18,4.5c0,0.9,0.06,58.96-0.17,78c-0.03,2.77-0.07,4.71-0.1,5.5","type":"㇑"},{"order":6,"d":"M49.75,56.5c0,1.5-0.44,2.48-0.82,3.11C42.37,70.49,29,83.75,15.75,90.5","type":"㇒"},{"order":7,"d":"M55,56.25c4.38,3.88,19.75,19,29.73,26.28c2.82,2.06,6.52,4.5,10.02,5.22","type":"㇏"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('東', 5, 2, 8, null, array['木', '日', '丿']::text[], array['トウ']::text[], array['ひがし']::text[], array['east']::text[], '[{"order":1,"d":"M30.63,25.23c2.36,0.62,4.86,0.47,7.25,0.22c8.24-0.86,22.7-2.7,32.4-3.57c2.38-0.21,4.51-0.14,6.85,0.22","type":"㇐"},{"order":2,"d":"M26.77,37.86c1.03,1.03,1.78,2.05,2.07,3.44c0.86,4.14,3.61,16.02,4.97,21.91c0.43,1.87,0.72,3.14,0.76,3.36","type":"㇑"},{"order":3,"d":"M29.55,39.31c14.7-2.12,34.45-4.37,48.18-5.5c2.89-0.24,4.02,2.01,3.49,4.2c-1.33,5.48-2.84,12.21-5.27,19.87c-0.52,1.65-1.08,3.3-1.7,4.94","type":"㇕a"},{"order":4,"d":"M32.25,51.07c8.12-0.88,37.75-4.12,45.57-4.4","type":"㇐a"},{"order":5,"d":"M35.76,63.99c8.99-1.05,28.37-2.68,38.3-3.23","type":"㇐a"},{"order":6,"d":"M51.25,12.32c1.5,1.5,2.25,3.5,2.25,5.25c0,4.5,0.06,55.21-0.14,75.75c-0.04,3.7-0.07,5.29-0.11,6.25","type":"㇑"},{"order":7,"d":"M51.62,63.94c-0.24,1.91-0.81,2.76-1.27,3.45c-6.59,9.83-20.19,21.12-31.6,26.42","type":"㇒"},{"order":8,"d":"M55,64.44c7.5,7.2,21.77,17.49,29.78,22.16c2.81,1.64,6.1,3.51,9.34,4.09","type":"㇏"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('校', 5, 1, 10, '木', array['木', '交', '亠', '父']::text[], array['コウ', 'キョウ']::text[], '{}'::text[], array['exam', 'school', 'printing', 'proof', 'correction']::text[], '[{"order":1,"d":"M11.53,40.68c1.1,0.32,2.6,0.45,4.53,0.32c5.4-0.35,16.57-3,23.14-4.04c1.25-0.2,2.3-0.18,3.07,0","type":"㇐"},{"order":2,"d":"M28.99,17.25c1.07,1.07,1.76,3.25,1.76,5.25c0,0.77-0.03,48.09-0.18,65.25c-0.03,3.03-0.05,5.16-0.07,6","type":"㇑"},{"order":3,"d":"M30.25,40.75c0,1.25-0.49,2.66-0.96,3.77C25.28,53.91,20.88,62.25,15,70","type":"㇒"},{"order":4,"d":"M33.75,51.25c2.75,1.5,6,5.25,7.25,7.75","type":"㇔/㇏"},{"order":5,"d":"M66.39,15.5c0.99,0.99,1.38,1.88,1.38,3.62c0,4.25-0.02,7.62-0.08,10.41","type":"㇑a"},{"order":6,"d":"M48.12,31.71c2.3,0.29,3.9,0.44,6.09,0.2c10.28-1.16,20.32-2.66,32.45-3.53c2.35-0.17,4.03-0.01,5.33,0.32","type":"㇐"},{"order":7,"d":"M59.24,38.93c0.2,0.53,0.06,2.27-0.4,3.14C57,45.5,53.75,49.5,50,52.5","type":"㇒"},{"order":8,"d":"M79.27,38.5c4.34,3.07,8.73,8.68,10.9,12.41","type":"㇔"},{"order":9,"d":"M79.15,49.18c0.35,1.32,0.17,2.62-0.54,4.18C72.25,67.25,58.75,83.25,44,91.25","type":"㇒"},{"order":10,"d":"M55.95,55.88c6.3,3.37,21.64,22.12,31.45,30.33c2.64,2.21,5.07,4.15,8.6,4.44","type":"㇏"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('母', 5, 2, 5, '毋', array['毋']::text[], array['ボ']::text[], array['はは', 'も']::text[], array['mother']::text[], '[{"order":1,"d":"M34.82,19.37c1.14,1.02,1.72,3.42,1.41,6.09c-1.46,12.62-8.22,32.3-13.04,44.1c-1.47,3.6-0.44,5.27,3.63,5.2c11.37-0.18,27.52,2.13,40.68,7.24c4.98,1.93,9.54,4.26,13.25,7.01","type":"㇗"},{"order":2,"d":"M37.32,22.07c4.81,0.56,13.81-1.32,39.18-6.07c4-0.75,5.92,0.77,5.5,4.25c-2.25,18.62-7,49-16.06,69.18c-3.36,7.49-9.86,1.68-11.42,0","type":"㇆a"},{"order":3,"d":"M49,28.5c3.88,1.98,10.03,8.16,11,11.25","type":"㇔"},{"order":4,"d":"M45.25,57.62c3.79,1.96,9.8,8.07,10.75,11.12","type":"㇔"},{"order":5,"d":"M9.88,51.45c2.21,0.63,6.26,0.87,8.46,0.63C46.77,49,67.12,47,90.65,46.07c3.68-0.15,5.89,0.3,7.72,0.61","type":"㇐"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('毎', 5, 2, 6, '毋', array['𠂉', '丿', '毋']::text[], array['マイ']::text[], array['ごと', '-ごと.に']::text[], array['every']::text[], '[{"order":1,"d":"M44.13,10.62c0.11,1.39-0.04,2.48-0.54,3.78c-2.23,5.81-9.37,16.73-16.84,22.34","type":"㇒"},{"order":2,"d":"M43.77,23.04c1.73,0.08,3.68,0.03,4.73-0.04c6.88-0.46,19.87-3.02,27.66-4.42c2.11-0.38,3.74-0.39,5.84-0.14","type":"㇐"},{"order":3,"d":"M41.55,34.87c1.1,0.91,1.96,3.97,1.36,6.3C40.25,51.5,33.25,67,29.45,72.74c-1.98,2.99-0.52,4.58,1.57,4.62c11.98,0.26,25.1,1.88,37.95,5.72c5.92,1.77,11.28,4.6,15.77,7.92","type":"㇛"},{"order":4,"d":"M44.26,37.32c9.17-1.07,22.11-2.57,28.58-3.32c3.9-0.45,6.36,2.01,6.1,5.12c-1.44,17.51-4.81,42.51-11.32,56.07c-2.99,6.22-6.5-1.15-7.52-2.27","type":"㇆a"},{"order":5,"d":"M58.71,39.5c0.51,1,0.75,2.74,0.53,4c-1.53,8.5-7.11,27-9.92,35","type":"㇑a"},{"order":6,"d":"M10.88,58.99c2.46,0.56,6.98,0.49,9.45,0.31c21.05-1.54,44.8-3.42,69.3-3.88c4.11-0.08,6.57,0.26,8.62,0.54","type":"㇐"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('気', 5, 1, 6, '气', array['气', '𠂉', '乂', '丿']::text[], array['キ', 'ケ']::text[], array['いき', 'き']::text[], array['spirit', 'mind', 'air', 'atmosphere', 'mood']::text[], '[{"order":1,"d":"M37.75,9.25c0.25,1.62-0.25,2.75-1,4.25C35.63,15.74,28,25.25,24,29","type":"㇒"},{"order":2,"d":"M36.5,21.25c1.33-0.03,3.29-0.05,4.8-0.32c9.2-1.68,18.17-3.46,26.98-5.27c1.63-0.33,3.71-0.64,5.21-0.91","type":"㇐"},{"order":3,"d":"M31.25,32.75c1.5,0.38,3.3,0.26,4.96,0.08c7.67-0.83,19.54-2.58,29.14-4.39c1.94-0.37,3.64-0.41,4.91-0.45","type":"㇐"},{"order":4,"d":"M18.5,47c1.88,0.75,4,0.88,6.25,0.5c15.08-2.51,35-5.62,48.25-8c4.73-0.85,5.6,0.47,4.5,6.25c-4,21,0.71,40.32,11.5,50c7.25,6.5,6.5,0.75,6-5.25","type":"㇈a"},{"order":5,"d":"M57,51.75c0.12,1.62-0.17,3.03-1,4.75C49.5,70,40.25,82.75,25.75,93.25","type":"㇒"},{"order":6,"d":"M30,63.75C41.5,68,54.5,78,62.25,90.5","type":"㇔/㇒"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('水', 5, 1, 4, '水', '{}'::text[], array['スイ']::text[], array['みず', 'みず-']::text[], array['water']::text[], '[{"order":1,"d":"M52.77,15.08c1.08,1.08,1.67,2.49,1.76,5.52c0.4,14.55-0.26,62.16-0.26,67.12c0,9.78-7.52,0.03-9.02-1.22","type":"㇚"},{"order":2,"d":"M17.5,45.75c1.75,0.62,3.73,0.43,5.25,0C25.88,44.88,36.09,41,38.59,40s4.47,1.24,3.75,3.5C39,54,28.25,69,19,74.75","type":"㇇"},{"order":3,"d":"M81.22,27.5c-0.22,1.25-0.72,2.25-1.52,2.97c-5.64,5.1-12.45,9.78-22.45,13.78","type":"㇒"},{"order":4,"d":"M57,46c8.82,10.73,19.23,21.46,28.42,27.42c2.16,1.4,4.52,3,7.08,3.58","type":"㇏"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('火', 5, 1, 4, '火', '{}'::text[], array['カ']::text[], array['ひ', '-び', 'ほ-']::text[], array['fire']::text[], '[{"order":1,"d":"M24.25,34c3.27,3.33,8.5,13,9.5,17.75","type":"㇔"},{"order":2,"d":"M83,27.25c0.5,1.38,0.22,2.74-0.5,4.25c-2.38,5-7.5,12.12-12.75,17.25","type":"㇒"},{"order":3,"d":"M52.5,14.25c1,1.25,1.5,3.12,1.5,5C54,69,39.62,80,21,91.5","type":"㇒"},{"order":4,"d":"M52.75,50c12.49,14.06,25.01,28.42,33.62,36.13c2.7,2.42,4.9,4.02,8.38,4.87","type":"㇏"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('父', 5, 2, 4, '父', '{}'::text[], array['フ']::text[], array['ちち']::text[], array['father']::text[], '[{"order":1,"d":"M38.49,18.25c0.39,1.38,0.07,2.89-0.59,4.16C32,33.91,26.32,39.13,18.75,45.62","type":"㇒"},{"order":2,"d":"M69.38,19.5c7.25,4,14.29,9.68,18.88,15.5","type":"㇔"},{"order":3,"d":"M67.7,39.68c0.55,1.57,0.31,3.8-0.42,5.92C60.63,64.87,48,80.25,23,90.25","type":"㇒"},{"order":4,"d":"M34.25,47c4.83,0,29,25.38,45.99,37.02c3.54,2.43,7.39,4.55,11.51,5.77","type":"㇏"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('生', 5, 1, 5, '生', '{}'::text[], array['セイ', 'ショウ']::text[], array['い.きる', 'い.かす', 'い.ける', 'う.まれる', 'うま.れる', 'う.まれ', 'うまれ', 'う.む', 'お.う', 'は.える', 'は.やす', 'き', 'なま', 'なま-', 'な.る', 'な.す', 'む.す', '-う']::text[], array['life', 'genuine', 'birth']::text[], '[{"order":1,"d":"M31.26,25.89c0.36,1.36,0.35,2.65-0.05,3.79c-2.34,6.69-7.24,17.22-14.96,24.19","type":"㇒"},{"order":2,"d":"M31.13,40.67c2.37,0.33,4.03,0.07,5.64-0.12c9.5-1.1,25.15-4.12,35.35-5.83c2.51-0.42,4.86-0.73,7.38-0.33","type":"㇐"},{"order":3,"d":"M52.31,12.63c1.28,1.28,2.01,3.12,2.01,5.23c0,4.01,0,65.14,0,69.77","type":"㇑a"},{"order":4,"d":"M29.38,64.03c2.64,0.67,5.38,0.31,8.04-0.02C49.45,62.51,62.16,61,72.5,59.86c2.38-0.26,4.99-0.76,7.38-0.23","type":"㇐"},{"order":5,"d":"M15.75,90.25c3.04,0.75,6.21,0.94,8.4,0.8C40.62,90,68.12,86.5,83.3,85.75c3.63-0.18,7.68,0,10.07,0.73","type":"㇐"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('男', 5, 1, 7, '田', array['田', '力']::text[], array['ダン', 'ナン']::text[], array['おとこ', 'お']::text[], array['male']::text[], '[{"order":1,"d":"M26.5,14.25c0.88,0.88,1.56,1.99,1.73,2.98c0.84,4.77,2.47,16.75,3.34,26.04c0.18,1.95,0.37,2.37,0.55,4.23","type":"㇑"},{"order":2,"d":"M29,15.95c11.38-1.45,41.21-4.57,49.56-4.71c3.9-0.07,5.44,1.51,4.91,5.29c-0.45,3.21-3.15,15.19-4.94,22.23c-0.41,1.62-0.79,2.99-1.4,4.19","type":"㇕a"},{"order":3,"d":"M54,15.97c0.77,0.77,1,1.91,1,2.79c0.02,6.32,0.2,22,0.2,22.75","type":"㇑a"},{"order":4,"d":"M30.98,30.82C45,29.12,57.12,28,80.53,26.34","type":"㇐a"},{"order":5,"d":"M32.87,44.74c11.38-1.24,28.38-2.99,44.14-3.7","type":"㇐a"},{"order":6,"d":"M19.98,60.98c2.15,0.67,4.58,0.78,6.77,0.53c13.46-1.53,42.24-5.66,51.88-6.86c5.26-0.66,6.86,1.04,5.72,6.27c-1.92,8.83-9,27.39-15.66,33.19c-5.11,4.45-7.44,2.14-9.69-0.86","type":"㇆"},{"order":7,"d":"M53.22,46.43c0.28,1.32,0.29,3.04-0.2,4.57C49.12,63.12,38,81.25,17.14,92.06","type":"㇒"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('白', 5, 1, 5, '白', array['日']::text[], array['ハク', 'ビャク']::text[], array['しろ', 'しら-', 'しろ.い']::text[], array['white']::text[], '[{"order":1,"d":"M55,13c0.38,1.5,0,3.25-0.57,4.29C51.32,22.93,46,31.12,36.81,40.22","type":"㇒"},{"order":2,"d":"M25.5,40.47c1.14,1.14,1.63,2.81,1.63,4.63c0,1.55,0.95,32.47,1.32,47.14c0.06,2.58,0.13,4.66,0.18,6","type":"㇑"},{"order":3,"d":"M28.27,43.98c13.98-1.73,39.08-4.47,49.67-5.48c5.19-0.5,7.37,0.76,7.06,5.38c-0.62,9.12-2.09,30.3-3.29,46.88c-0.17,2.42-0.33,4.65-0.46,6.57","type":"㇕a"},{"order":4,"d":"M29.13,67.44C42.25,66,72.38,63.62,82.57,63.4","type":"㇐a"},{"order":5,"d":"M29.69,94.49C43,93.75,66.62,92,80.19,91.41","type":"㇐a"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('百', 5, 1, 6, null, array['一', '白', '日']::text[], array['ヒャク', 'ビャク']::text[], array['もも']::text[], array['hundred']::text[], '[{"order":1,"d":"M16.13,20.23c2.22,0.54,6.29,0.75,8.51,0.54c21.49-2.02,41.86-4.39,59.22-4.98c3.7-0.12,5.92,0.26,7.77,0.53","type":"㇐"},{"order":2,"d":"M52.31,21.75c0.19,1.38,0.19,2.5-0.38,3.93c-1.65,4.19-4.81,9.19-8.66,14.68","type":"㇔"},{"order":3,"d":"M30.75,42.82c0.96,0.96,1.64,2.45,1.72,4.19c0.41,8.74,0.96,32.92,1.18,43.74c0.05,2.48,0.08,4.12,0.1,4.5","type":"㇑"},{"order":4,"d":"M33.55,44.8c10.35-1.37,35.73-4.38,38.78-4.59c3.15-0.22,4.92,1.17,4.92,4.24c0,4.48-0.68,32-0.92,44.06c-0.06,3.02-0.1,5.05-0.11,5.48","type":"㇕a"},{"order":5,"d":"M34.14,66.95c10.24-1.08,32.11-3.2,41.44-3.57","type":"㇐a"},{"order":6,"d":"M34.97,92.87c8.78-0.87,30.53-2.12,40.06-2.39","type":"㇐a"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('聞', 5, 2, 14, null, array['門', '耳']::text[], array['ブン', 'モン']::text[], array['き.く', 'き.こえる']::text[], array['hear', 'ask', 'listen']::text[], '[{"order":1,"d":"M16.14,17.97c0.94,0.94,1.51,2.16,1.51,3.25c0,0.77-0.03,48.45-0.18,66.29c-0.03,3.16-0.05,5.37-0.07,6.21","type":"㇑"},{"order":2,"d":"M19.01,19.6c6.86-1.22,18.49-3.1,21.08-3.39c1.9-0.21,3.03,0.79,3,2.46c-0.04,1.84-0.59,10.46-1.44,20.02c-0.09,1.04-0.15,2-0.15,2.69","type":"㇕a"},{"order":3,"d":"M18.81,30.43c6.94-1.05,15.82-2.55,22.41-2.9","type":"㇐a"},{"order":4,"d":"M17.86,42.57C26.25,41.25,33,40,40.42,39.4","type":"㇐a"},{"order":5,"d":"M66.21,14.22c0.66,0.66,1.17,1.78,1.17,2.93c0,0.56,0.12,13.19,0.17,19.1c0.02,1.71,0.03,2.83,0.03,2.91","type":"㇑"},{"order":6,"d":"M68.51,16.1c6.89-1.1,19.28-3.26,21.17-3.36c1.96-0.1,3.57,1.38,3.57,2.98c0,18.78-0.26,60.28-0.26,73.89c0,11.13-6.37,2.13-8.21,0.25","type":"㇆a"},{"order":7,"d":"M68.59,25.94c5.16-0.69,18.16-2.44,23-2.71","type":"㇐a"},{"order":8,"d":"M69.13,36.75c6.37-0.75,15.12-2,22.15-2.53","type":"㇐a"},{"order":9,"d":"M33.5,51.24c1.71,0.31,4.02,0.25,5.71,0.06c9.6-1.05,20.21-3.05,30.66-4.05c2.83-0.27,4.57-0.1,6,0.05","type":"㇐"},{"order":10,"d":"M42.71,53c0.89,0.89,1.3,2.26,1.3,3.51S44,79.31,44,83.84","type":"㇑a"},{"order":11,"d":"M45.13,61.43c4.49-0.43,13.74-2.05,19.78-2.36","type":"㇐a"},{"order":12,"d":"M44.81,71.67c5.72-0.67,12.31-1.92,20.12-2.95","type":"㇐a"},{"order":13,"d":"M32.51,85.14c0.99,0.86,2.2,1.23,3.25,0.92c4.87-1.43,28.2-7.83,34.76-9.39","type":"㇀"},{"order":14,"d":"M64.84,49.66c0.62,0.63,1.05,1.71,1.05,2.99c0,0.66,0.12,27.55,0.15,39.1c0.01,1.88,0.01,3.36,0.01,4.25","type":"㇑"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('行', 5, 2, 6, '行', array['彳', '亻']::text[], array['コウ', 'ギョウ', 'アン']::text[], array['い.く', 'ゆ.く', '-ゆ.き', '-ゆき', '-い.き', '-いき', 'おこな.う', 'おこ.なう']::text[], array['going', 'journey', 'carry out', 'conduct', 'act', 'line', 'row', 'bank']::text[], '[{"order":1,"d":"M32.49,12c-0.12,1-0.45,1.9-1.1,2.62C28.29,18.06,22.2,22.6,12.5,28","type":"㇒"},{"order":2,"d":"M36.5,31.75c0.07,0.73,0.08,2.28-0.39,3.18C32.12,42.5,23.83,52.5,11,62.75","type":"㇒"},{"order":3,"d":"M25.57,51.75c0.9,0.9,1.23,2.25,1.23,3.26c0,0.72,0.04,24.47-0.07,35.49c-0.02,2.19-0.04,3.87-0.07,4.75","type":"㇑"},{"order":4,"d":"M50.5,18.45c1.44,0.35,3.81,0.52,5.23,0.35c7.14-0.8,16.01-2.43,24.49-3.06c2.38-0.18,3.83-0.06,5.02,0.11","type":"㇐"},{"order":5,"d":"M43.13,41.42c1.5,0.38,4.27,0.58,5.76,0.38c12.86-1.67,28.86-4.05,41.85-5.38c2.49-0.26,4.01,0.18,5.26,0.37","type":"㇐"},{"order":6,"d":"M71.52,41.33c1.26,1.26,1.76,2.79,1.76,5.27c0,14.56-0.26,38.66-0.26,43.62c0,8.03-7.21-0.5-8.71-1.75","type":"㇚"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('西', 5, 2, 6, '西', '{}'::text[], array['セイ', 'サイ', 'ス']::text[], array['にし']::text[], array['west', 'Spain']::text[], '[{"order":1,"d":"M20.63,24.22c2.31,0.34,6.05,0.3,8.35,0.09c15.15-1.43,36.18-3.38,49.83-4.02c3.84-0.18,6.66-0.09,8.58,0.08","type":"㇐"},{"order":2,"d":"M18.25,48.63c1.25,1.25,2.14,3.42,2.33,4.49c1.25,6.77,3.24,20.18,5.12,33.35c0.27,1.87,0.53,3.72,0.77,5.53","type":"㇑"},{"order":3,"d":"M20.75,50.26c17.77-1.6,53.73-5.05,63.68-5.27c4.51-0.1,7.27,2.79,6.55,6.54c-1.6,8.35-4.1,21.97-6.49,32.97c-0.36,1.68-0.61,2.5-1.13,4.6","type":"㇕a"},{"order":4,"d":"M42.75,26.75c0.5,1.25,0.81,3.99,0.85,5.73C43.98,48.84,42,64.5,30.64,73.77","type":"㇒"},{"order":5,"d":"M60.6,24.46c0.94,1.12,1.74,2.94,1.74,4.67c0,13.33-0.45,21.61-0.45,27.37c0,10.25,0.62,11.14,11.36,11.14c6.38,0,8.94-0.54,10.55-1.53","type":"㇟a"},{"order":6,"d":"M27.34,88.55C40.75,88,66.69,86.2,83,85.97","type":"㇐a"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('見', 5, 1, 7, '見', array['目', '儿']::text[], array['ケン']::text[], array['み.る', 'み.える', 'み.せる']::text[], array['see', 'hopes', 'chances', 'idea', 'opinion', 'look at', 'visible']::text[], '[{"order":1,"d":"M32.5,15.46c0.96,0.96,1.18,2.1,1.18,3.52c0,1.12,0.07,27.43-0.02,39.27c-0.02,3.12-0.02,5.21,0.02,5.5","type":"㇑"},{"order":2,"d":"M34.65,17.15c9.23-1.27,22.23-2.65,31.1-3.65c2.99-0.34,4.26,1.01,4.26,3.55c0,2.5-0.1,28.08-0.14,38.96c-0.01,2.91-0.02,4.75-0.02,4.79","type":"㇕a"},{"order":3,"d":"M34.84,31.1c7.28-0.6,25.03-2.98,33.9-3.38","type":"㇐a"},{"order":4,"d":"M34.86,44.63C43.38,44,59,42.12,68.6,41.51","type":"㇐a"},{"order":5,"d":"M34.71,59.66C44.5,59,58.38,57.5,68.45,57.03","type":"㇐a"},{"order":6,"d":"M41.99,66.75c0.26,1.5,0.01,2.99-0.41,4.04c-2.7,6.83-13.83,20.83-28.41,27.87","type":"㇒"},{"order":7,"d":"M54.49,61.37c1.07,1.07,1.33,2.59,1.38,4.43c0.2,8.19,0.04,6.2,0.04,18.2c0,10.12,1.23,11.53,18.54,11.53c18.81,0,19.81-1.53,19.81-10.12","type":"㇟"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('話', 5, 2, 13, '言', array['言', '口', '舌', '千']::text[], array['ワ']::text[], array['はな.す', 'はなし']::text[], array['tale', 'talk']::text[], '[{"order":1,"d":"M24.99,14c2.36,1.5,6.1,6.17,6.7,8.5","type":"㇔"},{"order":2,"d":"M11.37,32.83c1.41,0.42,3.07,0.29,4.51,0.17c8.29-0.7,16.95-1.9,23.59-2.81c1.28-0.17,3.22,0.11,3.87,0.23","type":"㇐"},{"order":3,"d":"M17.78,47.06c1.05,0.32,2.15,0.35,3.23,0.29c4.11-0.23,10.69-1.59,14.43-1.97c1.31-0.13,2.68-0.13,4.04-0.13","type":"㇐"},{"order":4,"d":"M18.58,59.33c1.2,0.36,2.8,0.13,4.04,0.08c3.71-0.16,8.38-0.79,12.92-1.36c1.43-0.18,2.85-0.34,4.3-0.08","type":"㇐"},{"order":5,"d":"M17.4,71.9c0.81,0.68,1.33,1.82,1.49,2.87c0.73,4.61,1.4,8.31,2.2,13.18c0.22,1.33,0.43,2.62,0.63,3.8","type":"㇑"},{"order":6,"d":"M19.64,73.54c6.67-1.14,13.31-2.75,19.46-3.66c1.85-0.27,2.96,1.26,2.7,2.51c-0.89,4.19-2.46,8.16-4.05,14.07","type":"㇕b"},{"order":7,"d":"M22.49,89.55c4.76-0.55,8.86-1.17,14.02-1.72c0.93-0.1,1.91,0.04,2.97-0.09","type":"㇐b"},{"order":8,"d":"M81.75,13.75c-0.12,1.25-0.79,2.39-1.66,3.06c-4.84,3.69-15.34,9.94-29.34,14.94","type":"㇒"},{"order":9,"d":"M45.39,45.8c1.55,0.34,4.36,0.62,6.73,0.34C62.8,44.9,76.37,43.07,91,42.23c2.28-0.13,4.49-0.01,6.75,0.29","type":"㇐"},{"order":10,"d":"M68.87,27.19c1.4,1.4,1.85,3.06,1.85,4.88c0,1.44-0.21,28.18-0.21,35.16","type":"㇑a"},{"order":11,"d":"M52.07,67.83c0.93,1.17,1.22,1.76,1.35,2.34c1.38,6.2,2.13,12.33,3.08,20.33c0.13,1.14,0.27,2.31,0.42,3.53","type":"㇑"},{"order":12,"d":"M54.62,69.29c12.9-1.37,25.41-2.73,32.68-3.31c2.94-0.24,3.79,2.4,3.37,3.8c-1.47,4.87-3.03,11.64-5.04,18.35","type":"㇕b"},{"order":13,"d":"M56.64,91.74c7.5-0.57,16.99-1.13,27.14-1.93c1.37-0.11,2.75-0.22,4.13-0.34","type":"㇐b"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('語', 5, 2, 14, '言', array['言', '口', '吾', '五', '二']::text[], array['ゴ']::text[], array['かた.る', 'かた.らう']::text[], array['word', 'speech', 'language']::text[], '[{"order":1,"d":"M26,15.25c2.82,1.41,7.29,5.8,8,8","type":"㇔"},{"order":2,"d":"M12.37,32.97c1.25,0.28,2.88,0.66,4.36,0.53c7.02-0.59,17.78-1.75,25.95-3c1.52-0.23,3.57-0.38,5.16,0.03","type":"㇐"},{"order":3,"d":"M18.73,45.76c0.38,0.18,2.71,0.2,3.1,0.18c3.97-0.21,9.79-1.19,14.46-2.31c1.67-0.4,2.71-0.38,3.86-0.08","type":"㇐"},{"order":4,"d":"M18.73,58.89c0.89,0.23,1.89,0.36,3.35,0.15c3.89-0.54,10.71-1.51,14.85-2.29c0.7-0.13,1.82-0.26,2.61-0.1","type":"㇐"},{"order":5,"d":"M17.14,71.9c0.63,0.62,1.12,1.65,1.23,2.57c0.63,5.03,1.51,10.28,2.23,15.59c0.14,1.03,0.27,2.02,0.41,2.93","type":"㇑"},{"order":6,"d":"M19.37,73.6c5.67-0.94,15.47-2.73,20.36-3.48c1.49-0.22,2.39,1.05,2.18,2.08c-0.71,3.44-2.27,9.75-3.23,13.89","type":"㇕b"},{"order":7,"d":"M21.47,89.02c3.95-0.45,10.71-1.19,16.28-1.61c1.21-0.09,2.36-0.17,3.41-0.22","type":"㇐b"},{"order":8,"d":"M51.79,17.49c1.38,0.26,3.91,0.28,5.27,0.15C63.88,17,72.62,15.62,80,15.32c2.3-0.1,3.67,0.04,4.81,0.15","type":"㇐"},{"order":9,"d":"M67.75,20.25c0.37,1.25,0.5,2.38,0.23,3.75c-0.75,3.78-6.03,23.83-7.96,31.58","type":"㇑a"},{"order":10,"d":"M52.18,36.96c1.82,0.66,4.17,0.95,5.84,0.66c8.48-1.5,16.13-3.06,22.74-4.1c2.49-0.39,4.05,1.27,3.71,2.93c-0.6,2.93-2.48,11.43-3.74,17.86","type":"㇕c"},{"order":11,"d":"M46.33,58.46c1.13,0.24,3.94,0.2,5.07,0.08c12.34-1.29,19.11-2.39,40.88-4.02c1.88-0.14,3.75-0.02,4.69,0.09","type":"㇐"},{"order":12,"d":"M52.5,69.88c0.93,0.93,1.42,2.28,1.54,3.31c0.71,6.06,1.42,12.65,2.06,19.3c0.15,1.5,0.28,2.44,0.4,3.75","type":"㇑"},{"order":13,"d":"M54.99,71.67c9.47-1.45,23.75-3.41,28.85-3.9c2.14-0.21,3.28,0.98,2.86,2.93c-0.84,3.88-3.08,12.57-4.39,17.58","type":"㇕b"},{"order":14,"d":"M57.2,91.49c5.94-0.55,14.67-1.24,23.54-1.76c1.3-0.08,2.63-0.13,3.97-0.2","type":"㇐b"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('読', 5, 2, 14, '言', array['言', '口', '売', '士', '冖', '儿', '丿']::text[], array['ドク', 'トク', 'トウ']::text[], array['よ.む', '-よ.み']::text[], array['read']::text[], '[{"order":1,"d":"M22.38,14.75c2.25,1.63,5.81,6.71,6.37,9.25","type":"㇔"},{"order":2,"d":"M10.37,33.08c1.61,0.48,3.62,0.35,5.27,0.14c5.96-0.76,13.52-1.42,20.1-2.38c1.5-0.22,3.09-0.43,4.6-0.16","type":"㇐"},{"order":3,"d":"M16.23,46.31c1.17,0.37,2.73,0.18,3.93-0.01c3.99-0.62,8.33-1.2,11.58-1.97c1.35-0.32,3.26-0.58,4.65-0.58","type":"㇐"},{"order":4,"d":"M16.73,58.58c1.02,0.35,2.46,0.15,3.53,0.04c3.8-0.4,9.57-1.17,12.55-1.77c1.45-0.29,2.94-0.48,4.22-0.14","type":"㇐"},{"order":5,"d":"M15.64,70.4c0.71,0.61,1.08,1.37,1.12,2.29c0.79,3.76,1.71,9.85,2.52,15.05c0.16,1.05,0.32,2.06,0.48,3","type":"㇑"},{"order":6,"d":"M17.75,72.05c6.09-0.91,11.59-1.7,17.42-2.67c1.7-0.28,2.73,1.3,2.49,2.58c-0.85,4.46-1.61,6.91-2.88,12.78","type":"㇕b"},{"order":7,"d":"M20.47,88.3c4.06-0.46,7.76-1.19,12.79-1.92c0.92-0.13,1.88-0.26,2.9-0.39","type":"㇐b"},{"order":8,"d":"M46.37,26.71c2.31,0.59,4.67,0.42,7,0.15c9.97-1.14,21.82-2.23,29.77-3.06c2.36-0.25,4.38-0.21,6.71,0.14","type":"㇐"},{"order":9,"d":"M65.76,13.25c1.06,1.06,1.59,2.08,1.59,3.25c0,8.5-0.07,17.03-0.19,20.46","type":"㇑a"},{"order":10,"d":"M52.53,38.58c2.22,0.42,4.15,0.3,5.98,0.08C64,38,71.21,37.1,78,36.47c1.61-0.15,3.63-0.29,5.23,0.04","type":"㇐"},{"order":11,"d":"M46.14,48.1c-0.11,3.93-1.7,12-2.6,14.35","type":"㇔"},{"order":12,"d":"M47,49.96c11.42-1.27,28-3.71,41.35-4.28c9.15-0.39,0.43,7.14-0.74,8.35","type":"㇖b"},{"order":13,"d":"M59.49,59.25c0.5,1.52,0.71,3.09,0.29,4.83c-2.76,11.61-6.54,22.94-15.26,30.61","type":"㇒"},{"order":14,"d":"M71.64,56.26c1.11,1.24,1.65,2.67,1.69,4.37c0.11,4.62-0.13,16.99-0.13,24.62c0,9.5,0.8,10.52,11.3,10.52c11,0,11.38-1.02,11.38-7.31","type":"㇟"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('車', 5, 1, 7, '車', '{}'::text[], array['シャ']::text[], array['くるま']::text[], array['car']::text[], '[{"order":1,"d":"M26,26c2.85,0.69,6.1,0.14,8.98-0.1c11.09-0.93,25.8-2.64,38.89-3.51c2.68-0.18,5.22-0.16,7.88,0.23","type":"㇐"},{"order":2,"d":"M27.5,37.92c0.81,0.5,1.83,2.39,1.98,3.05c0.85,3.73,1.83,11.31,2.95,18.54c0.32,2.09,0.41,3.2,0.75,5.24","type":"㇑"},{"order":3,"d":"M30.36,39.49c14.52-1.61,36.14-4.11,47.63-4.5c3.46-0.12,4.17,1.57,4.03,3.08c-0.42,4.32-2.01,13.81-3.5,20.19c-0.21,0.89-0.51,1.87-0.76,3","type":"㇕a"},{"order":4,"d":"M32.5,51.25c13.75-1.5,34.25-3.75,47-4.25","type":"㇐a"},{"order":5,"d":"M34.25,63.25C46,61.62,65,59.75,77,59.25","type":"㇐a"},{"order":6,"d":"M16,77.86c3.62,0.89,7.38,0.77,10.63,0.39c18.51-2.14,39.85-4.55,57.12-5.45c3.05-0.16,6.5-0.05,9.5,0.63","type":"㇐"},{"order":7,"d":"M52.5,11.51c1.36,1.36,2.06,2.78,2.14,6.02c0.03,1.07-0.07,48.79-0.19,70.7c-0.02,4.27-0.05,7.36-0.07,8.65","type":"㇑"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('金', 5, 1, 8, '金', '{}'::text[], array['キン', 'コン', 'ゴン']::text[], array['かね', 'かな-', '-がね']::text[], array['gold']::text[], '[{"order":1,"d":"M51.75,11.88c0.25,1.52-0.22,3.57-0.8,4.84C47.73,23.79,33.13,47.1,14.5,58","type":"㇒"},{"order":2,"d":"M52.25,18.25c9.5,7.5,34.14,30.88,37.21,32.67c3.12,1.82,4.14,2.66,5.54,2.83","type":"㇏"},{"order":3,"d":"M34.02,47.08c1.69,0.65,3.85,0.36,5.6,0.21c6.91-0.6,14.33-1.69,23.99-2.64c2.07-0.2,4.1-0.4,6.15,0.12","type":"㇐"},{"order":4,"d":"M30.18,64.96c1.95,0.67,4.47,0.31,6.47,0.12c9.24-0.87,17.42-1.58,31.35-2.53c2.3-0.16,4.68-0.36,6.96,0.08","type":"㇐"},{"order":5,"d":"M51.47,48.82c0.89,0.85,0.89,3.76,0.89,4.43c0,3.64,0.27,38.71,0.22,39.82","type":"㇑a"},{"order":6,"d":"M31,74.75c3.25,3,7.48,9.27,8.5,12","type":"㇔"},{"order":7,"d":"M73.01,72.11c0.24,1.14,0.11,2.46-0.54,3.51C70.38,79,66.44,83.22,63,86","type":"㇒"},{"order":8,"d":"M18.5,94.86c2.88,1.01,6.41,0.4,9.37,0.15c16.55-1.42,32.95-2.12,51.51-3c3.13-0.15,6.32-0.27,9.38,0.59","type":"㇐"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('長', 5, 2, 8, '長', '{}'::text[], array['チョウ']::text[], array['なが.い', 'おさ']::text[], array['long', 'leader', 'superior', 'senior']::text[], '[{"order":1,"d":"M34,14.75C35.25,16,36,18,36,19.5s0,33.5,0,35.75","type":"㇑a"},{"order":2,"d":"M37.75,16c9.6-0.15,21.73-3.26,26.63-4.2c1.97-0.38,3.9-0.41,5.87,0.06","type":"㇐b"},{"order":3,"d":"M37.25,29.5C48.12,28.25,57,27,64,25.72c1.96-0.36,3.76-0.25,5.25,0.06","type":"㇐b"},{"order":4,"d":"M37.5,42.5c8.88-0.86,21.62-2.62,26.75-3.53c1.97-0.35,3.88-0.32,5.75,0","type":"㇐b"},{"order":5,"d":"M10.88,58.23c3.14,0.86,6.44,0.68,9.62,0.29c19.73-2.35,44.86-6.1,65-7.61c2.97-0.22,5.7-0.08,8.63,0.4","type":"㇐"},{"order":6,"d":"M31.25,60.25c0.94,0.94,1.39,2.38,1.39,4c0,11.82-0.7,28.19-0.7,30.19s1.65,3.14,3.74,1.64c2.09-1.5,17.25-11.09,20.03-12.59","type":"㇙"},{"order":7,"d":"M76.52,55.25c0.23,1.25-0.33,2.45-1.05,3.41C73.5,61.25,69.62,65,64.62,68.75","type":"㇒"},{"order":8,"d":"M46.5,62.25c8.21,0,34.52,25.9,44.28,29.5C93.12,92.61,94.51,93,97,93.5","type":"㇏"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('間', 5, 2, 12, '門', array['門', '日']::text[], array['カン', 'ケン']::text[], array['あいだ', 'ま', 'あい']::text[], array['interval', 'space']::text[], '[{"order":1,"d":"M18.64,15.3c0.71,0.71,1.18,1.82,1.18,3.43c0,3.89-0.05,56.65-0.19,72.77c-0.02,1.92-0.03,4.03-0.05,4.65","type":"㇑"},{"order":2,"d":"M21.01,16.81c5.75-0.6,18.73-2.74,20.5-2.84c1.85-0.1,2.86,0.28,2.9,2.02c0.06,2.75-0.5,16.1-0.85,20.76c-0.12,1.55-0.19,2.57-0.19,2.7","type":"㇕a"},{"order":3,"d":"M20.95,27.27c5.99-0.61,14.92-2.02,21.88-2.6","type":"㇐a"},{"order":4,"d":"M21.02,39.04c8.11-1.19,14.14-2.1,21.31-2.64","type":"㇐a"},{"order":5,"d":"M63.19,13.1c0.98,0.98,1.34,2.15,1.34,2.97c0,5.8-0.08,12.65-0.06,18.93c0.01,2.01,0.02,3.4,0.06,3.58","type":"㇑"},{"order":6,"d":"M65.32,14.77c5.97-0.68,20.69-3.19,22.38-3.28c1.8-0.09,2.81,0.88,2.81,2.82c0,17-0.22,66.12-0.22,78.44c0,10.5-6.35,1.36-7.72,0.23","type":"㇆a"},{"order":7,"d":"M65.63,24.79c4.49-0.42,19.73-1.99,23.35-1.99","type":"㇐a"},{"order":8,"d":"M65.22,36.07c6.41-0.32,16.53-1.32,23.49-1.81","type":"㇐a"},{"order":9,"d":"M40.56,50.95c0.74,0.74,1.04,1.93,1.04,2.99c0,0.83-0.08,20.84-0.05,29.06c0.01,2.25,0.02,2.77,0.05,3","type":"㇑"},{"order":10,"d":"M42.26,52.09c5.56-0.48,19.71-1.98,21.3-2.1c1.68-0.13,2.76,1.46,2.63,2.24c-0.21,1.24-0.41,20.66-0.48,29.02c-0.02,2.29-0.03,3.8-0.03,3.97","type":"㇕a"},{"order":11,"d":"M42.64,66.6c5.11-0.48,17.36-1.73,21.88-2.07","type":"㇐a"},{"order":12,"d":"M42.25,82.8c5.13-0.3,17-1.55,22.26-2.05","type":"㇐a"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('雨', 5, 1, 8, '雨', '{}'::text[], array['ウ']::text[], array['あめ', 'あま-', '-さめ']::text[], array['rain']::text[], '[{"order":1,"d":"M25.75,22.37c1.87,0.4,4.47,0.62,6.32,0.4c11.68-1.39,28.28-3.77,41.25-4.64c2.49-0.17,4.37-0.12,7.18,0.28","type":"㇐"},{"order":2,"d":"M15.5,41.25c1.25,1.5,1.66,3.26,1.89,5.19c1.24,10.69,2.19,26.61,2.66,36.31c0.13,2.7,0.2,5,0.2,6","type":"㇑"},{"order":3,"d":"M18.25,44.25c1.42-0.09,62.76-5.33,69.5-6c2.5-0.25,4.61,1,4.5,3.75c-0.5,12.75-1.77,28.11-6,44.75c-1.88,7.38-5.38,1.88-8.5-1.25","type":"㇆a"},{"order":4,"d":"M52.25,23.5C53.31,24.56,54,26.25,54,28c0,0.82-0.25,37.8-0.43,53c-0.04,3.43-0.07,5.74-0.07,6.25","type":"㇑"},{"order":5,"d":"M31,53.5c4.21,1.24,8.95,3.94,11.25,6","type":"㇔"},{"order":6,"d":"M30.5,68.75c3.8,1.26,9.68,5.89,11.75,8","type":"㇔"},{"order":7,"d":"M66.88,48.88c4.98,1.99,10.63,5.97,12.62,7.62","type":"㇔"},{"order":8,"d":"M67.25,66.5c2.75,1,9,5.5,11,7.75","type":"㇔"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('電', 5, 2, 13, '雨', array['雨', '日']::text[], array['デン']::text[], '{}'::text[], array['electricity']::text[], '[{"order":1,"d":"M34.66,16.19c2.31,0.7,4.78,0.25,7.11-0.04c6.03-0.75,16.15-1.97,23.49-2.76c2.19-0.23,4.03-0.14,6.05,0.1","type":"㇐"},{"order":2,"d":"M19.51,29.11c-0.2,5.55-1.93,11.7-3.21,17.3","type":"㇔/㇑"},{"order":3,"d":"M20.85,32.18C37.62,30.38,70,25.62,86.4,25.2c9.1-0.24,2.35,6.05-0.78,9.53","type":"㇖b/㇆"},{"order":4,"d":"M50.92,17.26c1.1,1.1,1.83,2.49,1.83,3.76c0,3.98-0.16,17.08-0.23,23.73c-0.02,2.1-0.04,3.56-0.04,3.89","type":"㇑"},{"order":5,"d":"M32.75,36.46c3.42,0.53,8.09,2.12,9.96,3","type":"㇔"},{"order":6,"d":"M31.25,45c3.16,0.57,8.05,2.68,9.77,3.64","type":"㇔"},{"order":7,"d":"M65.5,33.47c3.66,0.79,7.81,2.37,9.28,3.03","type":"㇔"},{"order":8,"d":"M65.54,41.89c2.82,0.77,6.67,3.06,8.21,4.34","type":"㇔"},{"order":9,"d":"M25.86,55.87c0.89,1.04,1.07,1.52,1.21,2.88c0.47,4.62,2.55,21.84,2.55,22.22c0,0.43,0.19,1.93,0.37,2.79","type":"㇑"},{"order":10,"d":"M28.04,57.11c10.79-1,41.49-4.23,43.85-4.37c4.11-0.24,5.36,1.76,4.73,4.82c-0.27,1.31-2.37,9.94-4.05,17.74c-0.2,0.95-0.69,2.39-0.69,3.04","type":"㇕a"},{"order":11,"d":"M29.46,68.34c7.42-0.97,36.17-3.47,44.14-3.8","type":"㇐a"},{"order":12,"d":"M31.02,80.34C42.25,79,59.5,77.75,71.25,76.75","type":"㇐a"},{"order":13,"d":"M48.42,57.62c1.08,1.13,1.45,2.8,1.45,4.78c0,4.85-0.1,12.75-0.1,18.85c0,12.75,1.48,14.5,20.5,14.5c19.23,0,20.18-2.75,20.18-10.82","type":"㇟"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('食', 5, 2, 9, '食', '{}'::text[], array['ショク', 'ジキ']::text[], array['く.う', 'く.らう', 'た.べる', 'は.む']::text[], array['eat', 'food']::text[], '[{"order":1,"d":"M52.75,10.5c0.11,0.98-0.19,2.67-0.97,3.93C45,25.34,31.75,41.19,14,51.5","type":"㇒"},{"order":2,"d":"M52.75,16.25c5.09,4.8,25.71,19.61,33.7,24.9c2.68,1.78,5.37,2.79,8.55,3.35","type":"㇏"},{"order":3,"d":"M52.25,29.25c1,1,1.5,2.25,1.5,3.5c0,2,0,3,0,5.5","type":"㇑a"},{"order":4,"d":"M38,40c0.83,0.47,2.19,1,3.86,0.83c9.39-0.96,21.95-2.76,23.25-2.84c1.67-0.1,3.14,0.88,3.11,2.53C68.2,41.8,67,53.25,66.34,62.4c-0.07,0.94-0.13,1.36-0.13,1.99","type":"㇕"},{"order":5,"d":"M40.83,51.73C47.25,51.25,59.5,50,66,49.75","type":"㇐a"},{"order":6,"d":"M40.69,63.9c7.04-0.52,16.55-1.62,24.6-2.04","type":"㇐a"},{"order":7,"d":"M38.25,40.25c1.12,1.12,1.5,2.62,1.5,4c0,9.12,0,43.62,0,47.25c0,4,1,4.88,4.12,2.88c2.93-1.87,6.75-5.25,10.88-8.38","type":"㇙"},{"order":8,"d":"M74,64c0.25,1.25,0.09,2.57-0.75,3.5c-3.5,3.88-4.5,4.88-7.25,7.5","type":"㇒"},{"order":9,"d":"M51.5,71C55.75,71,77,90,81,92.75c2.49,1.71,4.62,2.62,7.5,3.5","type":"㇏"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
values ('高', 5, 2, 10, '高', array['亠', '口', '冋', '冂']::text[], array['コウ']::text[], array['たか.い', 'たか', '-だか', 'たか.まる', 'たか.める']::text[], array['tall', 'high', 'expensive']::text[], '[{"order":1,"d":"M52.47,11.75c1.08,1.08,1.48,2.25,1.48,4.22c0,1.53-0.12,4.28-0.12,5.45","type":"㇑a"},{"order":2,"d":"M22.9,25.7c2.68,0.3,4.96,0.26,7.47-0.04c14.76-1.78,35.83-4.16,49.3-5.17c2.89-0.22,4.99-0.12,6.81,0.33","type":"㇐"},{"order":3,"d":"M36.25,34.75c1,0.63,1.5,1.5,1.78,2.89c0.72,3.59,1.36,7.37,2.05,11.85c0.2,1.3,0.17,1.82,0.44,3.01","type":"㇑"},{"order":4,"d":"M39.05,36.33c9.95-1.71,23.99-3.65,29.61-4.1c2.96-0.23,3.83,1.02,3.14,3.31c-0.88,2.93-2.17,7.01-3.32,10.2","type":"㇕b"},{"order":5,"d":"M41.28,49.94c6.57-0.42,16.36-1.87,25.72-2.71c1.3-0.12,2.59-0.22,3.85-0.31","type":"㇐b"},{"order":6,"d":"M21,60.25c1.31,1.31,1.9,2.76,2.21,5c0.79,5.62,2.21,18.19,3.16,26.99c0.15,1.39,0.28,2.67,0.38,3.76","type":"㇑"},{"order":7,"d":"M24.06,64c16.08-1.51,58.63-6.55,60.19-6.75c3.75-0.5,6,1.5,5.25,6.25c-1.49,9.45-2.62,19.62-5.25,28.25c-2.05,6.75-5.38,2.5-7.8,0","type":"㇆a"},{"order":8,"d":"M41.5,71.68c0.66,0.66,1.16,1.63,1.31,2.47c0.89,2.82,1.58,7.24,2.39,11.81c0.21,1.16,0.4,1.78,0.56,2.79","type":"㇑"},{"order":9,"d":"M44.02,73.08c6.79-1.36,17.1-2.86,20.92-3.35c1.81-0.23,3.31,1.02,3.13,2.5c-0.35,2.92-1.96,8.31-3.12,11.75","type":"㇕b"},{"order":10,"d":"M46.44,87.05c4.61-0.4,11.01-1.31,17.32-1.94c0.88-0.09,1.77-0.17,2.65-0.26","type":"㇐b"}]'::jsonb, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')
on conflict (character) do update set
  jlpt_level = excluded.jlpt_level,
  grade = excluded.grade,
  stroke_count = excluded.stroke_count,
  radical = coalesce(excluded.radical, public.kanji.radical),
  components = excluded.components,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  meanings_en = excluded.meanings_en,
  svg_paths = excluded.svg_paths,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-1-毎朝', 5, '毎朝', 'まいあさ', 'maiasa', array['every morning']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-2-問題', 5, '問題', 'もんだい', 'mondai', array['problem']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-3-お茶', 5, 'お茶', 'おちゃ', 'ocha', array['green tea']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-4-黒', 5, '黒', 'くろ', 'kuro', array['black']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-5-台所', 5, '台所', 'だいどころ', 'daidokoro', array['kitchen']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-6-葉書', 5, '葉書', 'はがき', 'hagaki', array['postcard']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-7-ペン', 5, 'ペン', 'ペン', 'pen', array['pen']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-8-ニュース', 5, 'ニュース', 'ニュース', 'nyūsu', array['news']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-9-花瓶', 5, '花瓶', 'かびん', 'kabin', array['a vase']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-10-フォーク', 5, 'フォーク', 'フォーク', 'fōku', array['fork']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-11-引く', 5, '引く', 'ひく', 'hiku', array['to pull']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-12-フィルム', 5, 'フィルム', 'フィルム', 'firumu', array['roll of film']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-13-磨く', 5, '磨く', 'みがく', 'migaku', array['to brush teeth', 'to polish']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-14-押す', 5, '押す', 'おす', 'osu', array['to push', 'to stamp something']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-15-売る', 5, '売る', 'うる', 'uru', array['to sell']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-16-電気', 5, '電気', 'でんき', 'denki', array['electricity', 'electric light']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-17-並ぶ', 5, '並ぶ', 'ならぶ', 'narabu', array['to line up', 'to stand in a line']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-18-病気', 5, '病気', 'びょうき', 'byōki', array['illness']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-19-ポケット', 5, 'ポケット', 'ポケット', 'poketto', array['pocket']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-20-頭', 5, '頭', 'あたま', 'atama', array['head']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-21-はし', 5, 'はし', 'はし', 'hashi', array['chopsticks']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-22-英語', 5, '英語', 'えいご', 'eigo', array['English language']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-23-家', 5, '家', 'いえ', 'ie', array['house']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-24-一月', 5, '一月', 'ひとつき', 'hitotsuki', array['one month']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-25-暑い', 5, '暑い', 'あつい', 'atsui', array['hot']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-26-遊ぶ', 5, '遊ぶ', 'あそぶ', 'asobu', array['to play', 'to make a visit']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-27-取る', 5, '取る', 'とる', 'toru', array['to take something']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-28-九', 5, '九', 'きゅう / く', 'kyū / ku', array['nine']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-29-閉める', 5, '閉める', 'しめる', 'shimeru', array['to close something']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-30-たいへん', 5, 'たいへん', 'たいへん', 'taihen', array['very']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-31-奥さん', 5, '奥さん', 'おくさん', 'okusan', array['(honorable) wife']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-32-作文', 5, '作文', 'さくぶん', 'sakubun', array['composition', 'writing']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-33-便利', 5, '便利', 'べんり', 'benri', array['useful', 'convenient']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-34-右', 5, '右', 'みぎ', 'migi', array['right side']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-35-寒い', 5, '寒い', 'さむい', 'samui', array['cold']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-36-あびる', 5, 'あびる', 'あびる', 'abiru', array['to bathe', 'to shower']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-37-十', 5, '十', 'じゅう  とお', 'jū  tō', array['ten']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-38-中', 5, '中', 'なか', 'naka', array['middle']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-39-消す', 5, '消す', 'けす', 'kesu', array['to erase', 'to turn off power']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-40-近く', 5, '近く', 'ちかく', 'chikaku', array['near']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-41-七つ', 5, '七つ', 'ななつ', 'nanatsu', array['seven']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-42-テープレコーダー', 5, 'テープレコーダー', 'テープレコーダー', 'tēpurekōdā', array['tape recorder']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-43-目', 5, '目', 'め', 'me', array['eye']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-44-空', 5, '空', 'そら', 'sora', array['sky']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-45-六日', 5, '六日', 'むいか', 'muika', array['six days', 'sixth day of the month']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-46-座る', 5, '座る', 'すわる', 'suwaru', array['to sit']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-47-年', 5, '年', 'とし', 'toshi', array['year']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-48-男の子', 5, '男の子', 'おとこのこ', 'otokonoko', array['boy']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-49-狭い', 5, '狭い', 'せまい', 'semai', array['narrow']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-50-冷蔵庫', 5, '冷蔵庫', 'れいぞうこ', 'reizōko', array['refrigerator']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-51-カメラ', 5, 'カメラ', 'カメラ', 'kamera', array['camera']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-52-玄関', 5, '玄関', 'げんかん', 'genkan', array['entry hall']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-53-違う', 5, '違う', 'ちがう', 'chigau', array['to differ']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-54-危ない', 5, '危ない', 'あぶない', 'abunai', array['dangerous']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-55-分かる', 5, '分かる', 'わかる', 'wakaru', array['to be understood']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-56-言う', 5, '言う', 'いう', 'iu', array['to say']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-57-飲む', 5, '飲む', 'のむ', 'nomu', array['to drink']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-58-練習', 5, '練習', 'れんしゅうする', 'renshūsuru', array['to practice']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-59-何', 5, '何', 'なん / なに', 'nan / nani', array['what']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-60-厚い', 5, '厚い', 'あつい', 'atsui', array['kind', 'deep', 'thick']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-61-毎月', 5, '毎月', 'まいげつ / まいつき', 'maigetsu / maitsuki', array['every month']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-62-閉まる', 5, '閉まる', 'しまる', 'shimaru', array['to close', 'to be closed']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-63-脱ぐ', 5, '脱ぐ', 'ぬぐ', 'nugu', array['to take off clothes']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-64-黒い', 5, '黒い', 'くろい', 'kuroi', array['black']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-65-登る', 5, '登る', 'のぼる', 'noboru', array['to climb']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-66-汚い', 5, '汚い', 'きたない', 'kitanai', array['dirty']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-67-雨', 5, '雨', 'あめ', 'ame', array['rain']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-68-お皿', 5, 'お皿', 'おさら', 'osara', array['plate', 'dish']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-69-速い', 5, '速い', 'はやい', 'hayai', array['quick']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-70-お風呂', 5, 'お風呂', 'おふろ', 'ofuro', array['bath']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-71-新しい', 5, '新しい', 'あたらしい', 'atarashii', array['new']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-72-廊下', 5, '廊下', 'ろうか', 'rōka', array['corridor']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-73-茶色', 5, '茶色', 'ちゃいろ', 'chairo', array['brown']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-74-コート', 5, 'コート', 'コート', 'kōto', array['coat', 'tennis court']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-75-手紙', 5, '手紙', 'てがみ', 'tegami', array['letter']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-76-要る', 5, '要る', 'いる', 'iru', array['to need']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-77-こっち', 5, 'こっち', 'こっち', 'kotchi', array['this person or way']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-78-スプーン', 5, 'スプーン', 'スプーン', 'supūn', array['spoon']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-79-時々', 5, '時々', 'ときどき', 'tokidoki', array['sometimes']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-80-傘', 5, '傘', 'かさ', 'kasa', array['umbrella']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-81-いい / よい', 5, 'いい / よい', 'いい / よい', 'ii / yoi', array['good']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-82-電話', 5, '電話', 'でんわ', 'denwa', array['telephone']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-83-勤める', 5, '勤める', 'つとめる', 'tsutomeru', array['to work for someone']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-84-安い', 5, '安い', 'やすい', 'yasui', array['cheap']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-85-どう', 5, 'どう', 'どう', 'dō', array['how', 'in what way']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-86-道', 5, '道', 'みち', 'michi', array['street']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-87-バス', 5, 'バス', 'バス', 'basu', array['bus']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-88-クラス', 5, 'クラス', 'クラス', 'kurasu', array['class']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-89-差す', 5, '差す', 'さす', 'sasu', array['to stretch out hands', 'to raise an umbrella']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-90-スポーツ', 5, 'スポーツ', 'スポーツ', 'supōtsu', array['sport']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-91-どっち', 5, 'どっち', 'どっち', 'dotchi', array['which']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-92-そば', 5, 'そば', 'そば', 'soba', array['near', 'beside']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-93-新聞', 5, '新聞', 'しんぶん', 'shinbun', array['newspaper']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-94-どうして', 5, 'どうして', 'どうして', 'dōshite', array['for what reason']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-95-庭', 5, '庭', 'にわ', 'niwa', array['garden']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-96-大きな', 5, '大きな', 'おおきな', 'ōkina', array['big']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-97-辺', 5, '辺', 'へん', 'hen', array['area']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-98-番号', 5, '番号', 'ばんごう', 'bangō', array['number']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-99-家族', 5, '家族', 'かぞく', 'kazoku', array['family']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-100-下手', 5, '下手', 'へた', 'heta', array['unskillful']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-101-料理', 5, '料理', 'りょうり', 'ryōri', array['cuisine']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-102-カレー', 5, 'カレー', 'カレー', 'karē', array['curry']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-103-六', 5, '六', 'ろく', 'roku', array['six']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-104-今年', 5, '今年', 'ことし', 'kotoshi', array['this year']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-105-初めて', 5, '初めて', 'はじめて', 'hajimete', array['for the first time']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-106-風邪', 5, '風邪', 'かぜ', 'kaze', array['a cold']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-107-赤い', 5, '赤い', 'あかい', 'akai', array['red']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-108-甘い', 5, '甘い', 'あまい', 'amai', array['sweet']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-109-西', 5, '西', 'にし', 'nishi', array['west']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-110-毎週', 5, '毎週', 'まいしゅう', 'maishū', array['every week']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-111-いつも', 5, 'いつも', 'いつも', 'itsumo', array['always']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-112-五つ', 5, '五つ', 'いつつ', 'itsutsu', array['five']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-113-建物', 5, '建物', 'たてもの', 'tatemono', array['building']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-114-なる', 5, 'なる', 'なる', 'naru', array['to become']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-115-まっすぐ', 5, 'まっすぐ', 'まっすぐ', 'massugu', array['straight ahead', 'direct']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-116-作る', 5, '作る', 'つくる', 'tsukuru', array['to make']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-117-風', 5, '風', 'かぜ', 'kaze', array['wind']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-118-少し', 5, '少し', 'すこし', 'sukoshi', array['few']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-119-大学', 5, '大学', 'だいがく', 'daigaku', array['university']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-120-シャツ', 5, 'シャツ', 'シャツ', 'shatsu', array['shirt']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-121-病院', 5, '病院', 'びょういん', 'byōin', array['hospital']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-122-会社', 5, '会社', 'かいしゃ', 'kaisha', array['company']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-123-無くす', 5, '無くす', 'なくす', 'nakusu', array['to lose something']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-124-スリッパ', 5, 'スリッパ', 'スリッパ', 'surippa', array['slippers']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-125-地下鉄', 5, '地下鉄', 'ちかてつ', 'chikatetsu', array['underground train']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-126-ページ', 5, 'ページ', 'ページ', 'pēji', array['page']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-127-曇る', 5, '曇る', 'くもる', 'kumoru', array['to become cloudy', 'to become dim']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-128-辞書', 5, '辞書', 'じしょ', 'jisho', array['dictionary']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-129-万年筆', 5, '万年筆', 'まんねんひつ', 'mannenhitsu', array['fountain pen']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-130-海', 5, '海', 'うみ', 'umi', array['sea']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-131-エレベーター', 5, 'エレベーター', 'エレベーター', 'erebētā', array['elevator']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-132-たぶん', 5, 'たぶん', 'たぶん', 'tabun', array['probably']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-133-夕方', 5, '夕方', 'ゆうがた', 'yūgata', array['evening']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-134-東', 5, '東', 'ひがし', 'higashi', array['east']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-135-声', 5, '声', 'こえ', 'koe', array['voice']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-136-撮る', 5, '撮る', 'とる', 'toru', array['to take a photo or record a film']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-137-私', 5, '私', 'わたくし', 'watakushi', array['(humble) I', 'myself']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-138-両親', 5, '両親', 'りょうしん', 'ryōshin', array['both parents']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-139-きれい', 5, 'きれい', 'きれい', 'kirei', array['pretty', 'clean']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-140-どうぞ', 5, 'どうぞ', 'どうぞ', 'dōzo', array['please']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-141-好き', 5, '好き', 'すき', 'suki', array['likeable']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-142-静か', 5, '静か', 'しずか', 'shizuka', array['quiet']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-143-お父さん', 5, 'お父さん', 'おとうさん', 'otōsan', array['(honorable) father']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-144-人', 5, '人', 'ひと', 'hito', array['person']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-145-覚える', 5, '覚える', 'おぼえる', 'oboeru', array['to remember']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-146-休み', 5, '休み', 'やすみ', 'yasumi', array['rest', 'holiday']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-147-池', 5, '池', 'いけ', 'ike', array['pond']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-148-始まる', 5, '始まる', 'はじまる', 'hajimaru', array['to begin']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-149-困る', 5, '困る', 'こまる', 'komaru', array['to be worried']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-150-ほか', 5, 'ほか', 'ほか', 'hoka', array['other', 'the rest']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-151-ちゃわん', 5, 'ちゃわん', 'ちゃわん', 'chawan', array['rice bowl']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-152-疲れる', 5, '疲れる', 'つかれる', 'tsukareru', array['to get tired']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-153-掃除', 5, '掃除', 'そうじする', 'sōjisuru', array['to clean', 'to sweep']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-154-賑やか', 5, '賑やか', 'にぎやか', 'nigiyaka', array['bustling', 'busy']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-155-一つ', 5, '一つ', 'ひとつ', 'hitotsu', array['one']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-156-来週', 5, '来週', 'らいしゅう', 'raishū', array['next week']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-157-財布', 5, '財布', 'さいふ', 'saifu', array['wallet']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-158-知る', 5, '知る', 'しる', 'shiru', array['to know']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-159-教える', 5, '教える', 'おしえる', 'oshieru', array['to teach', 'to tell']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-160-朝御飯', 5, '朝御飯', 'あさごはん', 'asagohan', array['breakfast']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-161-飛ぶ', 5, '飛ぶ', 'とぶ', 'tobu', array['to fly', 'to hop']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-162-言葉', 5, '言葉', 'ことば', 'kotoba', array['word', 'language']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-163-キロ / キログラム', 5, 'キロ / キログラム', 'キロ / キログラム', 'kiro / kiroguramu', array['kilogram']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-164-赤', 5, '赤', 'あか', 'aka', array['red']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-165-自分', 5, '自分', 'じぶん', 'jibun', array['oneself']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-166-デパート', 5, 'デパート', 'デパート', 'depāto', array['department store']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-167-薄い', 5, '薄い', 'うすい', 'usui', array['thin', 'weak']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-168-高い', 5, '高い', 'たかい', 'takai', array['tall', 'expensive']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-169-帰る', 5, '帰る', 'かえる', 'kaeru', array['to go back']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-170-はい', 5, 'はい', 'はい', 'hai', array['yes']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-171-卵', 5, '卵', 'たまご', 'tamago', array['egg']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-172-低い', 5, '低い', 'ひくい', 'hikui', array['short', 'low']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-173-なぜ', 5, 'なぜ', 'なぜ', 'naze', array['why']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-174-一日', 5, '一日', 'いちにち', 'ichinichi', array['(1) one day', '(2) first of month']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-175-いいえ', 5, 'いいえ', 'いいえ', 'iie', array['no']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-176-小さな', 5, '小さな', 'ちいさな', 'chiisana', array['little']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-177-時間', 5, '時間', 'じかん', 'jikan', array['time']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-178-上げる', 5, '上げる', 'あげる', 'ageru', array['to give']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-179-ふろ', 5, 'ふろ', 'ふろ', 'furo', array['bath']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-180-生徒', 5, '生徒', 'せいと', 'seito', array['pupil']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-181-レストラン', 5, 'レストラン', 'レストラン', 'resutoran', array['restaurant']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-182-出す', 5, '出す', 'だす', 'dasu', array['to put out']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-183-かわいい', 5, 'かわいい', 'かわいい', 'kawaii', array['cute']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-184-音楽', 5, '音楽', 'おんがく', 'ongaku', array['music']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-185-歌', 5, '歌', 'うた', 'uta', array['song']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-186-いちばん', 5, 'いちばん', 'いちばん', 'ichiban', array['best', 'first']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-187-咲く', 5, '咲く', 'さく', 'saku', array['to bloom']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-188-山', 5, '山', 'やま', 'yama', array['mountain']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-189-テレビ', 5, 'テレビ', 'テレビ', 'terebi', array['television']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-190-授業', 5, '授業', 'じゅぎょう', 'jugyō', array['lesson', 'class work']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-191-暖かい', 5, '暖かい', 'あたたかい', 'atatakai', array['warm']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-192-セーター', 5, 'セーター', 'セーター', 'sētā', array['sweater', 'jumper']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-193-自転車', 5, '自転車', 'じてんしゃ', 'jitensha', array['bicycle']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-194-ラジカセ / ラジオカセット', 5, 'ラジカセ / ラジオカセット', 'ラジカセ / ラジオカセット', 'rajikase / rajiokasetto', array['radio cassette player']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-195-つける', 5, 'つける', 'つける', 'tsukeru', array['to turn on']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-196-さ来年', 5, 'さ来年', 'さらいねん', 'sarainen', array['year after next']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-197-学校', 5, '学校', 'がっこう', 'gakkō', array['school']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-198-いくら', 5, 'いくら', 'いくら', 'ikura', array['how much?']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-199-四', 5, '四', 'し / よん', 'shi / yon', array['four']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-200-入る', 5, '入る', 'はいる', 'hairu', array['to enter', 'to contain']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-201-曇り', 5, '曇り', 'くもり', 'kumori', array['cloudy weather']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-202-外国', 5, '外国', 'がいこく', 'gaikoku', array['foreign country']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-203-温い', 5, '温い', 'ぬるい', 'nurui', array['luke warm']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-204-そうして / そして', 5, 'そうして / そして', 'そうして / そして', 'sōshite / soshite', array['and']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-205-どうも', 5, 'どうも', 'どうも', 'dōmo', array['thanks']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-206-仕事', 5, '仕事', 'しごと', 'shigoto', array['job']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-207-窓', 5, '窓', 'まど', 'mado', array['window']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-208-晩', 5, '晩', 'ばん', 'ban', array['evening']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-209-難しい', 5, '難しい', 'むずかしい', 'muzukashii', array['difficult']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-210-村', 5, '村', 'むら', 'mura', array['village']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-211-鉛筆', 5, '鉛筆', 'えんぴつ', 'enpitsu', array['pencil']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-212-長い', 5, '長い', 'ながい', 'nagai', array['long']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-213-生まれる', 5, '生まれる', 'うまれる', 'umareru', array['to be born']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-214-雑誌', 5, '雑誌', 'ざっし', 'zasshi', array['magazine']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-215-国', 5, '国', 'くに', 'kuni', array['country']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-216-おまわりさん', 5, 'おまわりさん', 'おまわりさん', 'omawarisan', array['friendly term for policeman']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-217-今朝', 5, '今朝', 'けさ', 'kesa', array['this morning']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-218-晴れる', 5, '晴れる', 'はれる', 'hareru', array['to be sunny']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-219-夕飯', 5, '夕飯', 'ゆうはん', 'yūhan', array['dinner']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-220-一緒', 5, '一緒', 'いっしょ', 'issho', array['together']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-221-どれ', 5, 'どれ', 'どれ', 'dore', array['which (of three or more)']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-222-立つ', 5, '立つ', 'たつ', 'tatsu', array['to stand']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-223-元気', 5, '元気', 'げんき', 'genki', array['health', 'vitality']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-224-天気', 5, '天気', 'てんき', 'tenki', array['weather']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-225-医者', 5, '医者', 'いしゃ', 'isha', array['medical doctor']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-226-七', 5, '七', 'しち / なな', 'shichi / nana', array['seven']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-227-はく', 5, 'はく', 'はく', 'haku', array['to wear', 'to put on trousers']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-228-だんだん', 5, 'だんだん', 'だんだん', 'dandan', array['gradually']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-229-戸', 5, '戸', 'と', 'to', array['Japanese style door']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-230-ノート', 5, 'ノート', 'ノート', 'nōto', array['notebook', 'exercise book']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-231-また', 5, 'また', 'また', 'mata', array['again', 'and']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-232-今日', 5, '今日', 'きょう', 'kyō', array['today']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-233-とても', 5, 'とても', 'とても', 'totemo', array['very']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-234-一昨年', 5, '一昨年', 'おととし', 'ototoshi', array['year before last']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-235-文章', 5, '文章', 'ぶんしょう', 'bunshō', array['sentence', 'text']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-236-公園', 5, '公園', 'こうえん', 'kōen', array['park']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-237-借りる', 5, '借りる', 'かりる', 'kariru', array['to borrow']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-238-口', 5, '口', 'くち', 'kuchi', array['mouth', 'opening']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-239-持つ', 5, '持つ', 'もつ', 'motsu', array['to hold']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-240-上着', 5, '上着', 'うわぎ', 'uwagi', array['jacket']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-241-秋', 5, '秋', 'あき', 'aki', array['autumn']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-242-悪い', 5, '悪い', 'わるい', 'warui', array['bad']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-243-青い', 5, '青い', 'あおい', 'aoi', array['blue']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-244-住む', 5, '住む', 'すむ', 'sumu', array['to live in']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-245-かける', 5, 'かける', 'かける', 'kakeru', array['to call by phone']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-246-木曜日', 5, '木曜日', 'もくようび', 'mokuyōbi', array['Thursday']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-247-忘れる', 5, '忘れる', 'わすれる', 'wasureru', array['to forget']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-248-お手洗い', 5, 'お手洗い', 'おてあらい', 'otearai', array['bathroom']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-249-写真', 5, '写真', 'しゃしん', 'shashin', array['photograph']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-250-ゼロ', 5, 'ゼロ', 'ゼロ', 'zero', array['zero']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-251-いろいろ', 5, 'いろいろ', 'いろいろ', 'iroiro', array['various']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-252-もう', 5, 'もう', 'もう', 'mō', array['already']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-253-会う', 5, '会う', 'あう', 'au', array['to meet']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-254-南', 5, '南', 'みなみ', 'minami', array['south']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-255-五日', 5, '五日', 'いつか', 'itsuka', array['five days', 'fifth day']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-256-着る', 5, '着る', 'きる', 'kiru', array['to put on from the shoulders down']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-257-そこ', 5, 'そこ', 'そこ', 'soko', array['that place']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-258-終る', 5, '終る', 'おわる', 'owaru', array['to finish']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-259-どの', 5, 'どの', 'どの', 'dono', array['which']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-260-読む', 5, '読む', 'よむ', 'yomu', array['to read']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-261-それでは', 5, 'それでは', 'それでは', 'soredeha', array['in that situation']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-262-来月', 5, '来月', 'らいげつ', 'raigetsu', array['next month']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-263-果物', 5, '果物', 'くだもの', 'kudamono', array['fruit']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-264-止まる', 5, '止まる', 'とまる', 'tomaru', array['to come to a halt']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-265-着く', 5, '着く', 'つく', 'tsuku', array['to arrive at']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-266-大好き', 5, '大好き', 'だいすき', 'daisuki', array['to be very likeable']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-267-妹', 5, '妹', 'いもうと', 'imōto', array['(humble) younger sister']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-268-夏', 5, '夏', 'なつ', 'natsu', array['summer']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-269-今晩', 5, '今晩', 'こんばん', 'konban', array['this evening']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-270-塩', 5, '塩', 'しお', 'shio', array['salt']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-271-先週', 5, '先週', 'せんしゅう', 'senshū', array['last week']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-272-欲しい', 5, '欲しい', 'ほしい', 'hoshii', array['want']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-273-木', 5, '木', 'き', 'ki', array['tree', 'wood']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-274-ほんとう', 5, 'ほんとう', 'ほんとう', 'hontō', array['truth']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-275-薬', 5, '薬', 'くすり', 'kusuri', array['medicine']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-276-お菓子', 5, 'お菓子', 'おかし', 'okashi', array['sweets', 'candy']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-277-金曜日', 5, '金曜日', 'きんようび', 'kin''yōbi', array['Friday']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-278-まずい', 5, 'まずい', 'まずい', 'mazui', array['unpleasant']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-279-お酒', 5, 'お酒', 'おさけ', 'osake', array['alcohol', 'rice wine']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-280-多い', 5, '多い', 'おおい', 'ōi', array['many']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-281-動物', 5, '動物', 'どうぶつ', 'dōbutsu', array['animal']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-282-切符', 5, '切符', 'きっぷ', 'kippu', array['ticket']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-283-キロ / キロメートル', 5, 'キロ / キロメートル', 'キロ / キロメートル', 'kiro / kiromētoru', array['kilometre']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-284-呼ぶ', 5, '呼ぶ', 'よぶ', 'yobu', array['to call out', 'to invite']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-285-体', 5, '体', 'からだ', 'karada', array['body']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-286-ゆっくりと', 5, 'ゆっくりと', 'ゆっくりと', 'yukkurito', array['slowly']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-287-二日', 5, '二日', 'ふつか', 'futsuka', array['two days', 'second day of the month']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-288-大人', 5, '大人', 'おとな', 'otona', array['adult']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-289-歯', 5, '歯', 'は', 'ha', array['tooth']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-290-冬', 5, '冬', 'ふゆ', 'fuyu', array['winter']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-291-所', 5, '所', 'ところ', 'tokoro', array['place']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-292-吹く', 5, '吹く', 'ふく', 'fuku', array['to blow']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-293-足', 5, '足', 'あし', 'ashi', array['foot', 'leg']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-294-箱', 5, '箱', 'はこ', 'hako', array['box']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-295-八', 5, '八', 'はち', 'hachi', array['eight']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-296-朝', 5, '朝', 'あさ', 'asa', array['morning']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-297-一昨日', 5, '一昨日', 'おととい', 'ototoi', array['day before yesterday']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-298-有名', 5, '有名', 'ゆうめい', 'yūmei', array['famous']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-299-二十日', 5, '二十日', 'はつか', 'hatsuka', array['twenty days', 'twentieth']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-300-近い', 5, '近い', 'ちかい', 'chikai', array['near']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-301-ください', 5, 'ください', 'ください', 'kudasai', array['please']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-302-時計', 5, '時計', 'とけい', 'tokei', array['watch', 'clock']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-303-午後', 5, '午後', 'ごご', 'gogo', array['afternoon']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-304-食べ物', 5, '食べ物', 'たべもの', 'tabemono', array['food']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-305-降る', 5, '降る', 'ふる', 'furu', array['to fall', 'e.g. rain or snow']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-306-易しい', 5, '易しい', 'やさしい', 'yasashii', array['easy', 'simple']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-307-大使館', 5, '大使館', 'たいしかん', 'taishikan', array['embassy']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-308-誰', 5, '誰', 'だれ', 'dare', array['who']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-309-上', 5, '上', 'うえ', 'ue', array['on top of']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-310-五', 5, '五', 'ご', 'go', array['five']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-311-十日', 5, '十日', 'とおか', 'tōka', array['ten days', 'the tenth day']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-312-どちら', 5, 'どちら', 'どちら', 'dochira', array['which of two']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-313-プール', 5, 'プール', 'プール', 'pūru', array['swimming pool']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-314-小さい', 5, '小さい', 'ちいさい', 'chiisai', array['little']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-315-今週', 5, '今週', 'こんしゅう', 'konshū', array['this week']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-316-肉', 5, '肉', 'にく', 'niku', array['meat']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-317-零', 5, '零', 'れい', 'rei', array['zero']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-318-豚肉', 5, '豚肉', 'ぶたにく', 'butaniku', array['pork']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-319-広い', 5, '広い', 'ひろい', 'hiroi', array['spacious', 'wide']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-320-靴下', 5, '靴下', 'くつした', 'kutsushita', array['socks']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-321-一人', 5, '一人', 'ひとり', 'hitori', array['one person']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-322-かぎ', 5, 'かぎ', 'かぎ', 'kagi', array['key']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-323-向こう', 5, '向こう', 'むこう', 'mukō', array['over there']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-324-上手', 5, '上手', 'じょうず', 'jōzu', array['skillful']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-325-牛肉', 5, '牛肉', 'ぎゅうにく', 'gyūniku', array['beef']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-326-話', 5, '話', 'はなし', 'hanashi', array['talk', 'story']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-327-毎晩', 5, '毎晩', 'まいばん', 'maiban', array['every night']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-328-三つ', 5, '三つ', 'みっつ', 'mittsu', array['three']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-329-吸う', 5, '吸う', 'すう', 'sū', array['to smoke', 'to suck']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-330-銀行', 5, '銀行', 'ぎんこう', 'ginkō', array['bank']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-331-大切', 5, '大切', 'たいせつ', 'taisetsu', array['important']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-332-学生', 5, '学生', 'がくせい', 'gakusei', array['student']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-333-部屋', 5, '部屋', 'へや', 'heya', array['room']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-334-昼御飯', 5, '昼御飯', 'ひるごはん', 'hirugohan', array['midday meal']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-335-下', 5, '下', 'した', 'shita', array['below']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-336-二つ', 5, '二つ', 'ふたつ', 'futatsu', array['two']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-337-百', 5, '百', 'ひゃく', 'hyaku', array['hundred']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-338-地図', 5, '地図', 'ちず', 'chizu', array['map']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-339-八百屋', 5, '八百屋', 'やおや', 'yaoya', array['greengrocer']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-340-ネクタイ', 5, 'ネクタイ', 'ネクタイ', 'nekutai', array['tie', 'necktie']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-341-去年', 5, '去年', 'きょねん', 'kyonen', array['last year']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-342-火曜日', 5, '火曜日', 'かようび', 'kayōbi', array['Tuesday']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-343-乗る', 5, '乗る', 'のる', 'noru', array['to get on', 'to ride']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-344-弟', 5, '弟', 'おとうと', 'otōto', array['younger brother']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-345-あなた', 5, 'あなた', 'あなた', 'anata', array['you']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-346-千', 5, '千', 'せん', 'sen', array['thousand']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-347-緑', 5, '緑', 'みどり', 'midori', array['green']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-348-とり肉', 5, 'とり肉', 'とりにく', 'toriniku', array['chicken meat']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-349-軽い', 5, '軽い', 'かるい', 'karui', array['light']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-350-あまり', 5, 'あまり', 'あまり', 'amari', array['not very']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-351-帽子', 5, '帽子', 'ぼうし', 'bōshi', array['hat']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-352-丈夫', 5, '丈夫', 'じょうぶ', 'jōbu', array['strong', 'durable']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-353-入れる', 5, '入れる', 'いれる', 'ireru', array['to put in']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-354-二十歳', 5, '二十歳', 'はたち', 'hatachi', array['20 years old', '20th year']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-355-三日', 5, '三日', 'みっか', 'mikka', array['three days', 'third day of the month']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-356-遠い', 5, '遠い', 'とおい', 'tōi', array['far']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-357-夏休み', 5, '夏休み', 'なつやすみ', 'natsuyasumi', array['summer holiday']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-358-友達', 5, '友達', 'ともだち', 'tomodachi', array['friend']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-359-横', 5, '横', 'よこ', 'yoko', array['beside', 'side', 'width']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-360-冷たい', 5, '冷たい', 'つめたい', 'tsumetai', array['cold to the touch']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-361-夜', 5, '夜', 'よる', 'yoru', array['evening', 'night']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-362-トイレ', 5, 'トイレ', 'トイレ', 'toire', array['toilet']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-363-おなか', 5, 'おなか', 'おなか', 'onaka', array['stomach']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-364-どこ', 5, 'どこ', 'どこ', 'doko', array['where']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-365-暇', 5, '暇', 'ひま', 'hima', array['free time']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-366-鳴く', 5, '鳴く', 'なく', 'naku', array['animal noise. to chirp', 'roar or croak etc.']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-367-隣', 5, '隣', 'となり', 'tonari', array['next door to']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-368-先生', 5, '先生', 'せんせい', 'sensei', array['teacher', 'doctor']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-369-出口', 5, '出口', 'でぐち', 'deguchi', array['exit']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-370-後ろ', 5, '後ろ', 'うしろ', 'ushiro', array['behind']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-371-先月', 5, '先月', 'せんげつ', 'sengetsu', array['last month']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-372-テープ', 5, 'テープ', 'テープ', 'tēpu', array['tape']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-373-お姉さん', 5, 'お姉さん', 'おねえさん', 'oneesan', array['(honorable) older sister']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-374-じゃ / じゃあ', 5, 'じゃ / じゃあ', 'じゃ / じゃあ', 'ja / jaa', array['well then…']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-375-本', 5, '本', 'ほん', 'hon', array['book']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-376-泳ぐ', 5, '泳ぐ', 'およぐ', 'oyogu', array['to swim']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-377-灰皿', 5, '灰皿', 'はいざら', 'haizara', array['ashtray']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-378-門', 5, '門', 'もん', 'mon', array['gate']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-379-荷物', 5, '荷物', 'にもつ', 'nimotsu', array['luggage']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-380-この', 5, 'この', 'この', 'kono', array['this']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-381-書く', 5, '書く', 'かく', 'kaku', array['to write']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-382-毎年', 5, '毎年', 'まいねん / まいとし', 'mainen / maitoshi', array['every year']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-383-明日', 5, '明日', 'あした', 'ashita', array['tomorrow']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-384-ホテル', 5, 'ホテル', 'ホテル', 'hoteru', array['hotel']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-385-降りる', 5, '降りる', 'おりる', 'oriru', array['to get off', 'to descend']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-386-重い', 5, '重い', 'おもい', 'omoi', array['heavy']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-387-電車', 5, '電車', 'でんしゃ', 'densha', array['electric train']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-388-痛い', 5, '痛い', 'いたい', 'itai', array['painful']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-389-話す', 5, '話す', 'はなす', 'hanasu', array['to speak']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-390-りっぱ', 5, 'りっぱ', 'りっぱ', 'rippa', array['splendid']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-391-つまらない', 5, 'つまらない', 'つまらない', 'tsumaranai', array['boring']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-392-よく', 5, 'よく', 'よく', 'yoku', array['often', 'well']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-393-嫌', 5, '嫌', 'いや', 'iya', array['unpleasant']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-394-宿題', 5, '宿題', 'しゅくだい', 'shukudai', array['homework']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-395-死ぬ', 5, '死ぬ', 'しぬ', 'shinu', array['to die']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-396-みんな', 5, 'みんな', 'みんな', 'minna', array['everyone']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-397-万', 5, '万', 'まん', 'man', array['ten thousand']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-398-映画', 5, '映画', 'えいが', 'eiga', array['movie']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-399-遅い', 5, '遅い', 'おそい', 'osoi', array['late', 'slow']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-400-耳', 5, '耳', 'みみ', 'mimi', array['ear']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-401-かかる', 5, 'かかる', 'かかる', 'kakaru', array['to take time or money']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-402-でも', 5, 'でも', 'でも', 'demo', array['but']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-403-四つ', 5, '四つ', 'よっつ', 'yottsu', array['four']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-404-机', 5, '机', 'つくえ', 'tsukue', array['desk']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-405-あっち', 5, 'あっち', 'あっち', 'atchi', array['over there']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-406-買う', 5, '買う', 'かう', 'kau', array['to buy']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-407-開く', 5, '開く', 'あく', 'aku', array['to open', 'to become open']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-408-教室', 5, '教室', 'きょうしつ', 'kyōshitsu', array['classroom']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-409-かばん', 5, 'かばん', 'かばん', 'kaban', array['bag', 'basket']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-410-マッチ', 5, 'マッチ', 'マッチ', 'matchi', array['match']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-411-短い', 5, '短い', 'みじかい', 'mijikai', array['short']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-412-姉', 5, '姉', 'あね', 'ane', array['(humble) older sister']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-413-大勢', 5, '大勢', 'おおぜい', 'ōzei', array['great number of people']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-414-開ける', 5, '開ける', 'あける', 'akeru', array['to open']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-415-忙しい', 5, '忙しい', 'いそがしい', 'isogashii', array['busy', 'irritated']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-416-おばあさん', 5, 'おばあさん', 'おばあさん', 'obaasan', array['grandmother', 'female senior-citizen']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-417-店', 5, '店', 'みせ', 'mise', array['shop']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-418-ワイシャツ', 5, 'ワイシャツ', 'ワイシャツ', 'waishatsu', array['business shirt']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-419-北', 5, '北', 'きた', 'kita', array['north']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-420-ラジオ', 5, 'ラジオ', 'ラジオ', 'rajio', array['radio']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-421-すぐに', 5, 'すぐに', 'すぐに', 'suguni', array['instantly']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-422-ハンカチ', 5, 'ハンカチ', 'ハンカチ', 'hankachi', array['handkerchief']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-423-いつ', 5, 'いつ', 'いつ', 'itsu', array['when']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-424-全部', 5, '全部', 'ぜんぶ', 'zenbu', array['all']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-425-橋', 5, '橋', 'はし', 'hashi', array['bridge']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-426-川 / 河', 5, '川 / 河', 'かわ', 'kawa', array['river']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-427-バター', 5, 'バター', 'バター', 'batā', array['butter']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-428-もっと', 5, 'もっと', 'もっと', 'motto', array['more']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-429-入口', 5, '入口', 'いりぐち', 'iriguchi', array['entrance']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-430-など', 5, 'など', 'など', 'nado', array['et cetera']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-431-太い', 5, '太い', 'ふとい', 'futoi', array['fat']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-432-やる', 5, 'やる', 'やる', 'yaru', array['to do']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-433-自動車', 5, '自動車', 'じどうしゃ', 'jidōsha', array['automobile']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-434-昼', 5, '昼', 'ひる', 'hiru', array['noon', 'daytime']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-435-色', 5, '色', 'いろ', 'iro', array['colour']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-436-黄色', 5, '黄色', 'きいろ', 'kiiro', array['yellow']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-437-左', 5, '左', 'ひだり', 'hidari', array['left hand side']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-438-野菜', 5, '野菜', 'やさい', 'yasai', array['vegetable']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-439-シャワー', 5, 'シャワー', 'シャワー', 'shawā', array['shower']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-440-散歩', 5, '散歩', 'さんぽする', 'sanposuru', array['to stroll']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-441-三', 5, '三', 'さん', 'san', array['three']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-442-消える', 5, '消える', 'きえる', 'kieru', array['to disappear']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-443-映画館', 5, '映画館', 'えいがかん', 'eigakan', array['cinema']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-444-いす', 5, 'いす', 'いす', 'isu', array['chair']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-445-誕生日', 5, '誕生日', 'たんじょうび', 'tanjōbi', array['birthday']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-446-切る', 5, '切る', 'きる', 'kiru', array['to cut']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-447-七日', 5, '七日', 'なのか', 'nanoka', array['seven days', 'the seventh day']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-448-洗う', 5, '洗う', 'あらう', 'arau', array['to wash']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-449-あれ', 5, 'あれ', 'あれ', 'are', array['that']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-450-グラム', 5, 'グラム', 'グラム', 'guramu', array['gram']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-451-習う', 5, '習う', 'ならう', 'narau', array['to learn']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-452-後', 5, '後', 'あと', 'ato', array['afterwards']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-453-猫', 5, '猫', 'ねこ', 'neko', array['cat']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-454-図書館', 5, '図書館', 'としょかん', 'toshokan', array['library']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-455-並べる', 5, '並べる', 'ならべる', 'naraberu', array['to line up', 'to set up']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-456-しかし', 5, 'しかし', 'しかし', 'shikashi', array['however']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-457-大きい', 5, '大きい', 'おおきい', 'ōkii', array['big']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-458-八日', 5, '八日', 'ようか', 'yōka', array['eight days', 'eighth day of the month']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-459-歩く', 5, '歩く', 'あるく', 'aruku', array['to walk']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-460-ズボン', 5, 'ズボン', 'ズボン', 'zubon', array['trousers']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-461-九日', 5, '九日', 'ここのか', 'kokonoka', array['nine days', 'ninth day']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-462-そっち', 5, 'そっち', 'そっち', 'sotchi', array['over there']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-463-たて', 5, 'たて', 'たて', 'tate', array['length', 'height']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-464-カップ', 5, 'カップ', 'カップ', 'kappu', array['cup']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-465-あの', 5, 'あの', 'あの', 'ano', array['that over there']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-466-頼む', 5, '頼む', 'たのむ', 'tanomu', array['to ask']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-467-お兄さん', 5, 'お兄さん', 'おにいさん', 'oniisan', array['(honorable) older brother']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-468-手', 5, '手', 'て', 'te', array['hand']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-469-ええ', 5, 'ええ', 'ええ', 'ee', array['yes']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-470-毎日', 5, '毎日', 'まいにち', 'mainichi', array['every day']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-471-花', 5, '花', 'はな', 'hana', array['flower']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-472-一', 5, '一', 'いち', 'ichi', array['one']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-473-居る', 5, '居る', 'いる', 'iru', array['to be', 'to have (used for people and animals)']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-474-砂糖', 5, '砂糖', 'さとう', 'satō', array['sugar']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-475-カレンダー', 5, 'カレンダー', 'カレンダー', 'karendā', array['calendar']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-476-今', 5, '今', 'いま', 'ima', array['now']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-477-旅行', 5, '旅行', 'りょこう', 'ryokō', array['travel']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-478-できる', 5, 'できる', 'できる', 'dekiru', array['to be able to']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-479-春', 5, '春', 'はる', 'haru', array['spring']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-480-する', 5, 'する', 'する', 'suru', array['to do']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-481-八つ', 5, '八つ', 'やっつ', 'yattsu', array['eight']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-482-町', 5, '町', 'まち', 'machi', array['town', 'city']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-483-渡す', 5, '渡す', 'わたす', 'watasu', array['to hand over']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-484-青', 5, '青', 'あお', 'ao', array['blue']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-485-白', 5, '白', 'しろ', 'shiro', array['white']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-486-ある', 5, 'ある', 'ある', 'aru', array['to be', 'to have (used for inanimate objects)']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-487-ベッド', 5, 'ベッド', 'ベッド', 'beddo', array['bed']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-488-水', 5, '水', 'みず', 'mizu', array['water']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-489-いくつ', 5, 'いくつ', 'いくつ', 'ikutsu', array['how many?', 'how old?']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-490-楽しい', 5, '楽しい', 'たのしい', 'tanoshii', array['enjoyable']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-491-御飯', 5, '御飯', 'ごはん', 'gohan', array['cooked rice', 'meal']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-492-皆さん', 5, '皆さん', 'みなさん', 'minasan', array['everyone']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-493-おいしい', 5, 'おいしい', 'おいしい', 'oishii', array['delicious']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-494-ペット', 5, 'ペット', 'ペット', 'petto', array['pet']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-495-外', 5, '外', 'そと', 'soto', array['outside']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-496-前', 5, '前', 'まえ', 'mae', array['before']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-497-来る', 5, '来る', 'くる', 'kuru', array['to come']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-498-おもしろい', 5, 'おもしろい', 'おもしろい', 'omoshiroi', array['interesting']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-499-貸す', 5, '貸す', 'かす', 'kasu', array['to lend']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-500-早い', 5, '早い', 'はやい', 'hayai', array['early']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-501-弱い', 5, '弱い', 'よわい', 'yowai', array['weak']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-502-洗濯', 5, '洗濯', 'せんたく', 'sentaku', array['washing']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-503-九つ', 5, '九つ', 'ここのつ', 'kokonotsu', array['nine']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-504-来年', 5, '来年', 'らいねん', 'rainen', array['next year']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-505-眼鏡', 5, '眼鏡', 'めがね', 'megane', array['glasses']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-506-背', 5, '背', 'せ', 'se', array['height', 'stature']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-507-水曜日', 5, '水曜日', 'すいようび', 'suiyōbi', array['Wednesday']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-508-お金', 5, 'お金', 'おかね', 'okane', array['money']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-509-同じ', 5, '同じ', 'おなじ', 'onaji', array['same']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-510-弾く', 5, '弾く', 'ひく', 'hiku', array['to play an instrument with strings', 'including piano']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-511-土曜日', 5, '土曜日', 'どようび', 'doyōbi', array['Saturday']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-512-階段', 5, '階段', 'かいだん', 'kaidan', array['stairs']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-513-煩い', 5, '煩い', 'うるさい', 'urusai', array['noisy', 'annoying']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-514-半分', 5, '半分', 'はんぶん', 'hanbun', array['half minute']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-515-背広', 5, '背広', 'せびろ', 'sebiro', array['business suit']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-516-晴れ', 5, '晴れ', 'はれ', 'hare', array['clear weather']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-517-見せる', 5, '見せる', 'みせる', 'miseru', array['to show']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-518-飲み物', 5, '飲み物', 'のみもの', 'nomimono', array['a drink']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-519-雪', 5, '雪', 'ゆき', 'yuki', array['snow']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-520-買い物', 5, '買い物', 'かいもの', 'kaimono', array['shopping']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-521-交差点', 5, '交差点', 'こうさてん', 'kōsaten', array['intersection']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-522-駅', 5, '駅', 'えき', 'eki', array['station']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-523-大丈夫', 5, '大丈夫', 'だいじょうぶ', 'daijōbu', array['all right']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-524-ボールペン', 5, 'ボールペン', 'ボールペン', 'bōrupen', array['ball-point pen']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-525-勉強', 5, '勉強', 'べんきょうする', 'benkyōsuru', array['to study']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-526-兄弟', 5, '兄弟', 'きょうだい', 'kyōdai', array['(humble) siblings']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-527-封筒', 5, '封筒', 'ふうとう', 'fūtō', array['envelope']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-528-レコード', 5, 'レコード', 'レコード', 'rekōdo', array['record']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-529-コーヒー', 5, 'コーヒー', 'コーヒー', 'kōhī', array['coffee']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-530-漢字', 5, '漢字', 'かんじ', 'kanji', array['Chinese character']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-531-喫茶店', 5, '喫茶店', 'きっさてん', 'kissaten', array['coffee lounge']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-532-その', 5, 'その', 'その', 'sono', array['that']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-533-子供', 5, '子供', 'こども', 'kodomo', array['child']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-534-ちょっと', 5, 'ちょっと', 'ちょっと', 'chotto', array['somewhat']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-535-女の子', 5, '女の子', 'おんなのこ', 'onnanoko', array['girl']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-536-紙', 5, '紙', 'かみ', 'kami', array['paper']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-537-字引', 5, '字引', 'じびき', 'jibiki', array['dictionary']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-538-あさって', 5, 'あさって', 'あさって', 'asatte', array['day after tomorrow']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-539-嫌い', 5, '嫌い', 'きらい', 'kirai', array['hate']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-540-先', 5, '先', 'さき', 'saki', array['the future', 'previous']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-541-答える', 5, '答える', 'こたえる', 'kotaeru', array['to answer']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-542-食堂', 5, '食堂', 'しょくどう', 'shokudō', array['dining hall']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-543-テーブル', 5, 'テーブル', 'テーブル', 'tēburu', array['table']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-544-コピーする', 5, 'コピーする', 'コピーする', 'kopīsuru', array['to copy']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-545-働く', 5, '働く', 'はたらく', 'hataraku', array['to work']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-546-こんな', 5, 'こんな', 'こんな', 'konna', array['such']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-547-たくさん', 5, 'たくさん', 'たくさん', 'takusan', array['many']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-548-ドア', 5, 'ドア', 'ドア', 'doa', array['Western style door']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-549-見る  観る', 5, '見る  観る', 'みる', 'miru', array['to see', 'to watch']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-550-交番', 5, '交番', 'こうばん', 'kōban', array['police box']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-551-ナイフ', 5, 'ナイフ', 'ナイフ', 'naifu', array['knife']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-552-辛い', 5, '辛い', 'からい', 'karai', array['spicy']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-553-洋服', 5, '洋服', 'ようふく', 'yōfuku', array['western-style clothes']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-554-晩御飯', 5, '晩御飯', 'ばんごはん', 'bangohan', array['evening meal']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-555-車', 5, '車', 'くるま', 'kuruma', array['car', 'vehicle']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-556-ちょうど', 5, 'ちょうど', 'ちょうど', 'chōdo', array['exactly']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-557-もう一度', 5, 'もう一度', 'もういちど', 'mōichido', array['again']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-558-ポスト', 5, 'ポスト', 'ポスト', 'posuto', array['post']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-559-服', 5, '服', 'ふく', 'fuku', array['clothes']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-560-メートル', 5, 'メートル', 'メートル', 'mētoru', array['metre']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-561-パン', 5, 'パン', 'パン', 'pan', array['bread']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-562-半', 5, '半', 'はん', 'han', array['half']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-563-若い', 5, '若い', 'わかい', 'wakai', array['young']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-564-食べる', 5, '食べる', 'たべる', 'taberu', array['to eat']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-565-四日', 5, '四日', 'よっか', 'yokka', array['four days', 'fouth day of the month']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-566-警官', 5, '警官', 'けいかん', 'keikan', array['policeman']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-567-伯父 / 叔父', 5, '伯父 / 叔父', 'おじいさん', 'ojiisan', array['grandfather', 'male senior citizen']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-568-これ', 5, 'これ', 'これ', 'kore', array['this']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-569-アパート', 5, 'アパート', 'アパート', 'apāto', array['apartment']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-570-鳥', 5, '鳥', 'とり', 'tori', array['bird']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-571-ここ', 5, 'ここ', 'ここ', 'koko', array['here']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-572-方', 5, '方', 'かた', 'kata', array['person', 'way of doing']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-573-タクシー', 5, 'タクシー', 'タクシー', 'takushī', array['taxi']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-574-では', 5, 'では', 'では', 'deha', array['with that...']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-575-しょうゆ', 5, 'しょうゆ', 'しょうゆ', 'shōyu', array['soy sauce']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-576-少ない', 5, '少ない', 'すくない', 'sukunai', array['a few']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-577-白い', 5, '白い', 'しろい', 'shiroi', array['white']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-578-待つ', 5, '待つ', 'まつ', 'matsu', array['to wait']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-579-次', 5, '次', 'つぎ', 'tsugi', array['next']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-580-行く', 5, '行く', 'いく', 'iku', array['to go']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-581-角', 5, '角', 'かど', 'kado', array['a corner']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-582-男', 5, '男', 'おとこ', 'otoko', array['man']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-583-ギター', 5, 'ギター', 'ギター', 'gitā', array['guitar']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-584-聞く', 5, '聞く', 'きく', 'kiku', array['to hear', 'to listen to', 'to ask']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-585-走る', 5, '走る', 'はしる', 'hashiru', array['to run']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-586-お母さん', 5, 'お母さん', 'おかあさん', 'okaasan', array['(honorable) mother']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-587-意味', 5, '意味', 'いみ', 'imi', array['meaning']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-588-物', 5, '物', 'もの', 'mono', array['thing']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-589-強い', 5, '強い', 'つよい', 'tsuyoi', array['powerful']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-590-魚', 5, '魚', 'さかな', 'sakana', array['fish']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-591-切手', 5, '切手', 'きって', 'kitte', array['postage stamp']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-592-暗い', 5, '暗い', 'くらい', 'kurai', array['gloomy']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-593-出る', 5, '出る', 'でる', 'deru', array['to appear', 'to leave']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-594-犬', 5, '犬', 'いぬ', 'inu', array['dog']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-595-女', 5, '女', 'おんな', 'onna', array['woman']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-596-飛行機', 5, '飛行機', 'ひこうき', 'hikōki', array['aeroplane']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-597-日曜日', 5, '日曜日', 'にちようび', 'nichiyōbi', array['Sunday']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-598-より、ほう', 5, 'より、ほう', 'より、ほう', 'yori,hō', array['Used for comparison.']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-599-午前', 5, '午前', 'ごぜん', 'gozen', array['morning']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-600-名前', 5, '名前', 'なまえ', 'namae', array['name']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-601-丸い / 円い', 5, '丸い / 円い', 'まるい', 'marui', array['round', 'circular']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-602-曲る', 5, '曲る', 'まがる', 'magaru', array['to turn', 'to bend']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-603-鼻', 5, '鼻', 'はな', 'hana', array['nose']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-604-お弁当', 5, 'お弁当', 'おべんとう', 'obentō', array['boxed lunch']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-605-コップ', 5, 'コップ', 'コップ', 'koppu', array['a glass']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-606-結婚', 5, '結婚', 'けっこん', 'kekkon', array['marriage']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-607-置く', 5, '置く', 'おく', 'oku', array['to put']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-608-渡る', 5, '渡る', 'わたる', 'wataru', array['to go across']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-609-伯母さん / 叔母さん', 5, '伯母さん / 叔母さん', 'おばさん', 'obasan', array['aunt']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-610-それから', 5, 'それから', 'それから', 'sorekara', array['after that']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-611-明い', 5, '明い', 'あかるい', 'akarui', array['bright']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-612-家庭', 5, '家庭', 'かてい', 'katei', array['household']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-613-パーティー', 5, 'パーティー', 'パーティー', 'pātī', array['party']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-614-あちら', 5, 'あちら', 'あちら', 'achira', array['there']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-615-スカート', 5, 'スカート', 'スカート', 'sukāto', array['skirt']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-616-靴', 5, '靴', 'くつ', 'kutsu', array['shoes']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-617-ボタン', 5, 'ボタン', 'ボタン', 'botan', array['button']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-618-今月', 5, '今月', 'こんげつ', 'kongetsu', array['this month']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-619-返す', 5, '返す', 'かえす', 'kaesu', array['to return something']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-620-いかが', 5, 'いかが', 'いかが', 'ikaga', array['how']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-621-ストーブ', 5, 'ストーブ', 'ストーブ', 'sutōbu', array['heater']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-622-二人', 5, '二人', 'ふたり', 'futari', array['two people']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-623-起きる', 5, '起きる', 'おきる', 'okiru', array['to get up']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-624-さあ', 5, 'さあ', 'さあ', 'saa', array['well…']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-625-あそこ', 5, 'あそこ', 'あそこ', 'asoko', array['over there']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-626-古い', 5, '古い', 'ふるい', 'furui', array['old (not used for people)']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-627-黄色い', 5, '黄色い', 'きいろい', 'kiiroi', array['yellow']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-628-まだ', 5, 'まだ', 'まだ', 'mada', array['yet', 'still']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-629-歌う', 5, '歌う', 'うたう', 'utau', array['to sing']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-630-飴', 5, '飴', 'あめ', 'ame', array['candy']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-631-寝る', 5, '寝る', 'ねる', 'neru', array['to go to bed', 'to sleep']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-632-それ', 5, 'それ', 'それ', 'sore', array['that']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-633-質問', 5, '質問', 'しつもん', 'shitsumon', array['question']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-634-どなた', 5, 'どなた', 'どなた', 'donata', array['who']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-635-牛乳', 5, '牛乳', 'ぎゅうにゅう', 'gyūnyū', array['milk']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-636-二', 5, '二', 'に', 'ni', array['two']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-637-紅茶', 5, '紅茶', 'こうちゃ', 'kōcha', array['black tea']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-638-そちら', 5, 'そちら', 'そちら', 'sochira', array['over there']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-639-出かける', 5, '出かける', 'でかける', 'dekakeru', array['to go out']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-640-兄', 5, '兄', 'あに', 'ani', array['(humble) older brother']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-641-留学生', 5, '留学生', 'りゅうがくせい', 'ryūgakusei', array['overseas student']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-642-月曜日', 5, '月曜日', 'げつようび', 'getsuyōbi', array['Monday']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-643-締める', 5, '締める', 'しめる', 'shimeru', array['to tie']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-644-熱い', 5, '熱い', 'あつい', 'atsui', array['hot to the touch']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-645-郵便局', 5, '郵便局', 'ゆうびんきょく', 'yūbinkyoku', array['post office']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-646-細い', 5, '細い', 'ほそい', 'hosoi', array['thin']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-647-六つ', 5, '六つ', 'むっつ', 'muttsu', array['six']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-648-本棚', 5, '本棚', 'ほんだな', 'hondana', array['bookshelves']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-649-結構', 5, '結構', 'けっこう', 'kekkō', array['splendid', 'enough']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-650-こちら', 5, 'こちら', 'こちら', 'kochira', array['this person or way']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-651-昨夜', 5, '昨夜', 'ゆうべ', 'yūbe', array['last night']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-652-外国人', 5, '外国人', 'がいこくじん', 'gaikokujin', array['foreigner']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-653-絵', 5, '絵', 'え', 'e', array['picture']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-654-使う', 5, '使う', 'つかう', 'tsukau', array['to use']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-655-休む', 5, '休む', 'やすむ', 'yasumu', array['to rest']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-656-テスト', 5, 'テスト', 'テスト', 'tesuto', array['test']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-657-貼る', 5, '貼る', 'はる', 'haru', array['to stick']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-658-たばこ', 5, 'たばこ', 'たばこ', 'tabako', array['tobacco', 'cigarettes']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-659-涼しい', 5, '涼しい', 'すずしい', 'suzushii', array['refreshing']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-660-昨日', 5, '昨日', 'きのう', 'kinō', array['yesterday']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-661-せっけん', 5, 'せっけん', 'せっけん', 'sekken', array['economy']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();

insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
values ('jlpt-n5-662-初め / 始め', 5, '初め / 始め', 'はじめ', 'hajime', array['beginning']::text[], 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')
on conflict (external_id) do update set
  jlpt_level = excluded.jlpt_level,
  word = excluded.word,
  reading = excluded.reading,
  romaji = excluded.romaji,
  meanings_en = excluded.meanings_en,
  updated_at = now();
commit;
