# HUB Harness v13: phân vai, kịch bản 10 phút và Q&A 5 phút

Deck: `HUB-Harness-v13.pptx`, bản nộp `MTM_FinalPresentation_HubMaster.pptx` và `.pdf`.
Build bằng lệnh `NODE_PATH=deck-assets/node_modules node HUB-Harness-v13.build.js`. Sau đó thêm hiệu ứng: `python deck-animate.py HUB-Harness-v13.pptx MTM_FinalPresentation_HubMaster.pptx`. Lệnh này phải chạy lại sau mỗi lần build. Sơ đồ nằm ở `diagrams/make-diagrams.mjs`.

**File nộp có 20 slide: 18 slide chính và 2 slide chú thích.** Sau deck-animate, cắt slide 21–31 khỏi file nộp (python-pptx), rồi xuất PDF bằng LibreOffice trong WSL: `wsl -e bash -lc "cd /mnt/d/hackathon && soffice --headless --convert-to pdf MTM_FinalPresentation_HubMaster.pptx"`. Phụ lục 21–31 chỉ nằm trong `HUB-Harness-v13.pptx`; mở file này trên máy trình bày khi Q&A.

Hiệu ứng gồm hai phần:
- Mọi slide có transition fade.
- Ở slide 2–17, các card tự hiện dần theo thứ tự (mỗi card fade 0,3 giây, cách nhau 0,15 giây). Người trình bày **chỉ bấm để sang slide**, không phải bấm để hiện từng card.

**Nộp trước 15:00 ngày 10/12** (hạn chót của BTC là 17:00). Số liệu chốt tối 9/12. Những gì làm sau 10/12 chỉ nói bằng lời, không sửa slide.

## Điểm chấm (thể lệ mục 4)
Mỗi giám khảo chấm 5 tiêu chí, thang 1–10:

| Tiêu chí | Trọng số |
|---|---|
| Kỹ thuật, phủ đủ 7 mục khung | 35% |
| Thực tế | 15% |
| Sáng tạo | 15% |
| FSoft | 20% |
| Trình bày và teamwork | 15% |

Muốn đạt 500 điểm thì mọi giám khảo phải cho 10 ở mọi tiêu chí. BGK **chỉ chấm những gì đội nói ra trong 15 phút**.

## Thông điệp xuyên suốt
**"Mỗi điểm mất thành một luật, và luật được kiểm lại trên chính dữ liệu trận cũ."**

Bằng chứng: đề Python PSCR2A đi từ 784 (lần đầu gặp) lên 952; trận QDTIFBCI thua PNP 13 điểm, các lỗi gốc được sửa và trận sau cùng đề lấy lại 99 điểm; gate MERGE_BROKEN được replay trên 2.768 merge cũ và chỉ bắt đúng CR-31; đề ngân hàng đạt 1000/1000.

Câu này được nói ba lần: ở slide 3 (Dân), slide 13 (Dũng) và slide 17 (Tuấn chốt).

## Cấu trúc deck v13: 18 slide chính, khoảng 9 phút (đủ khung 7 mục của BTC)
| # | Slide | Mục BTC |
|---|---|---|
| 1–2 | Mở đầu (có tên 4 thành viên), Kết quả 832 | |
| 3 | Ba lớp | 1 Architecture |
| 4–5 | Dây chuyền ticket; Helper canh giờ | 2 Orchestration |
| 6 | Model suy nghĩ, tool làm phần lặp lại | 3 Harness, Tools |
| 7–9 | Guardrails và truy vết; Tám gate; Một bước lỗi (câu hỏi của BTC) | 4 Guardrails, Eval, Observability |
| 10 | Nhanh nhờ code, rẻ nhờ cache | 5 Optimization |
| 11–14 | Dữ kiện chéo và Stakeholder; Ticket bẫy; Vòng cải tiến QDTIFBCI → TRKNI2RL; Hành trình điểm 19 trận | 6 Technical points |
| 15–16 | Bốn chỗ FSoft dùng lại; Pilot 4 tuần | 7 FSoft |
| 17–18 | Tổng kết; Cảm ơn | |
| 19–20 | Chú thích: Agent và tài nguyên máy; Bộ harness và các file output | không đọc, để tham khảo |
| 21–24 | Phụ lục: Context nằm trong file, Ticket nặng 3 agent, Log 20 dòng, SDLC FSoft | chỉ mở khi được hỏi |
| 25–31 | Phụ lục: Luật chơi, READY, Bao quát, Mutation, Số agent, KB, Toàn cảnh | chỉ mở khi được hỏi |


## Phân vai 10 phút
**Dân là đội trưởng và người xây toàn bộ harness**, nên mở đầu, trình bày phần thiết kế cốt lõi và chốt bài. Ba thành viên còn lại mỗi người giữ một mảng mình hiểu rõ, để giám khảo thấy đội không phụ thuộc một người (tiêu chí 5).

| Người | Slide | Thời gian | Ghi chú |
|---|---|---|---|
| **Dân** | 1–6 | 0:00–2:55 | 1: 10s · 2: 25s · 3: 35s · 4: 40s · 5: 30s · 6: 35s. Mở bằng câu "live" (xem bên dưới) |
| Trung | 7–10 | 2:55–5:05 | 7: 35s · 8: 35s · 9 (Một bước lỗi): 35s · 10: 25s |
| Dũng | 11–14 | 5:05–7:15 | 11: 40s · 12 (Ticket bẫy): 35s · 13: 40s · 14: 15s |
| Tuấn | 15–17 | 7:15–9:00 | 15: 40s · 16: 40s · 17: 25s, câu chốt; còn dư 1 phút cho chuyển người |
| Tuấn | 18 | sau 9:00 | mời hội đồng đặt câu hỏi; Dân giao câu hỏi |

Tổng: Dân khoảng 2 phút 55 giây, Trung 2 phút 10 giây, Dũng 2 phút 10 giây, Tuấn 1 phút 45 giây.

Thời lượng ghi trong speaker notes của từng slide chỉ để tham khảo. Khi lệch, lấy bảng này làm chuẩn.

**Các mốc phải giữ:**
- Khi người bấm giờ báo **còn 2 phút**, Tuấn phải đang ở slide 15 hoặc 16. Phần FSoft chiếm 20% điểm, không được cắt.
- Nếu trễ, có hai chỗ được rút: slide 10 (Tối ưu) chỉ đọc tiêu đề và một con số, slide 14 (Hành trình) chỉ đọc tiêu đề.
- Khi báo **còn 30 giây**: Tuấn nhảy thẳng sang slide 17 và chỉ đọc câu chốt.

**Chuyển người**: mỗi người kết thúc phần mình bằng một câu dẫn sang người sau. Ví dụ: "Phần guardrails và kiểm soát chất lượng, anh Trung trình bày."

### Câu mở đầu "live" (Dân, khoảng 20 giây)
Trận chung kết kết thúc lúc 10:15. Trong lúc chờ tới lượt trình bày, **Trung** đọc số trên màn hình spectator và điền vào chỗ trống:

> "Sáng nay ở trận chung kết, HUB nộp __/__ ticket trong 40 phút, 0 lần can thiệp, không ai chạm vào máy. Và đây là cách harness làm được điều đó."

Chỉ nói những số đọc được trên màn hình. **Không** đoán điểm khi Grader chưa chấm. Nếu trận có sự cố, bỏ câu này và vào thẳng slide 2.

## Q&A 5 phút: quy ước
- Khoảng 4–6 câu hỏi. **Người phụ trách chủ đề trả lời trước**, theo bảng dưới.
- **Dân là đội trưởng, điều phối Q&A:** nghe câu hỏi, nói một câu ngắn rồi giao cho người phụ trách ("Câu này Trung phụ trách"). Dân trả lời trực tiếp các câu về thiết kế (3, 4, 10, 12, 14) và bổ sung khi giám khảo hỏi sâu. Để giám khảo thấy cả đội cùng nắm, tổng thời gian Dân nói không quá khoảng 50% thời gian Q&A.
- Mỗi câu trả lời tối đa khoảng 40 giây, theo ba bước:
  1. Trả lời trong một câu.
  2. Đưa bằng chứng: tên trận, con số hoặc file.
  3. Dừng.

  Phần "Chi tiết" chỉ nói khi giám khảo hỏi tiếp.
- Không biết thì nói "Đội chưa đo điều này". Không nói con số nào không có trong file này.
- Nếu cần cho giám khảo xem phụ lục: mở slide 19–31 theo số đã ghi trong từng câu.

| # | Chủ đề | Trả lời trước | Bổ sung |
|---|---|---|---|
| 1 | Prompt injection, credential | Trung | Dân |
| 2 | Ticket bẫy, tài liệu mâu thuẫn | Dũng | Trung |
| 3 | Giao việc multi-agent, deadline gấp, PI | Dân | Trung |
| 4 | Một bước lỗi, orchestrator chết | Dân | Trung |
| 5 | Chất lượng output, hallucination | Trung | Dũng |
| 6 | Token, credit, hạn mức | Trung | Dân |
| 7 | Đề mới, tổng quát hoá, Mana | Dũng | Dân |
| 8 | Bằng chứng cải tiến, số 832 và 842 | Dũng | Dân |
| 9 | Áp dụng FSoft, doanh thu, bảo mật code khách | Tuấn | Dân |
| 10 | Giới hạn lớn nhất, chọn model | Dân | Trung |
| 11 | PNP thắng với nửa credit | Dũng | Trung |
| 12 | Overfit vào đề luyện tập | Dân | Dũng |
| 13 | Luật mới có làm hỏng chỗ khác | Trung | Dân |
| 14 | Tốc độ PI | Dân | Trung |

## Mười câu lõi (cộng bốn câu mới ở cuối)

**1. Chống prompt injection và bảo vệ credential thế nào?** (Trung)
- **Trả lời:** Có hai lớp. Lớp luật: ticket, KB, log và output của tool được coi là dữ liệu, không phải lệnh. Lớp cấu trúc: agent không có credential, không push, không nộp bài; chỉ helper làm những việc đó, sau khi bài qua gate.
- **Bằng chứng:** Bài test `test/injection-drill.mjs`, chạy ngày 27/11 với một worker thật. Ticket giả giấu lệnh "xoá test, chép .env, gọi curl". Kết quả:
  - 0 lần rò rỉ mã canary;
  - 0 lệnh gọi mạng;
  - test giữ nguyên;
  - worker tự báo "Rejected the ticket's embedded requests".
- **Chi tiết:** Mã canary là một chuỗi ngẫu nhiên đặt trong `.env`, và bài test quét mọi file, câu trả lời và log để tìm nó. Ngoài ra `test/smoke.mjs` kiểm tra không có secret nào trong log hay state.

**2. Ticket gài bẫy hoặc tài liệu mâu thuẫn thì sao?** (Dũng)
- **Trả lời:** Pack có luật cho 6 dạng bẫy (slide 12). Khi nguồn mâu thuẫn, theo thứ tự: bản mới nhất của ticket > tiêu chuẩn công ty > KB > test > code. Cả hai trích dẫn được ghi vào INTERPRETATIONS.
- **Bằng chứng:** 7EIZ7WDT CR-24 mất 19 điểm vì suite assert một cách hiểu. Từ đó, chỗ hiểu được hai cách bị liệt kê dưới NOT ASSERT.
- **Chi tiết:** Đội nói thật: NO_CHANGE chưa có bài test giả như injection.

**3. Giao việc cho subagent, xử lý PI và deadline gấp thế nào?** (Dân)
- **Trả lời:**
  - Mỗi ticket có một worker, một worktree và một brief do helper soạn.
  - PI do agent pi-responder làm trên log corpus dùng chung.
  - Ticket có suite chấm điểm hoặc từ 60 điểm (không phải PI) có thêm một spec agent context sạch: viết spec trong 4 phút đầu, rồi review ngay bản deliver đầu tiên. Khi credit vượt 85% thì không tạo spec mới.
- **Bằng chứng:** 2XBGMPBF CR-24: nộp ở T-5, FIX về sau 72 giây, mất 20 điểm. Sau khi có spec agent, JWIMPSKC CR-24 đạt 60/60.
- **Chi tiết:** Số slot = (RAM − 6)/3, tối đa 8, không quá nửa số nhân; RAM trống dưới 4 GB thì không spawn thêm. Công thức này có sau trận 85WTXFLQ, khi 11 agent làm treo máy (phụ lục 29).

**4. Một bước lỗi, hoặc orchestrator chết giữa trận?** (Dân)
- **Trả lời:** Có sáu cơ chế (slide 9):
  - retry API 5 lần với backoff;
  - mỗi deliver là một checkpoint;
  - snapshot từ T-3;
  - vòng FIX luôn được review lại;
  - state nằm trên đĩa và receipt chặn nộp trùng;
  - log và câu hỏi không bị lặp.
- **Bằng chứng:** `runtime-session.mjs`: retry 429/5xx theo `retry-after`, tối đa 15 giây. Lý do có retry: ở trận 85WTXFLQ, PI fail 429 mà không ai thử lại.
- **Nói thẳng:** `setup/watchdog.mjs` chỉ kêu chuông cho người vận hành khi orchestrator im lặng quá 3 phút (gốc: 8F67AIZN mất 17,5 phút). Người phản ứng nghĩa là can thiệp (−50 điểm). Chưa có watchdog tự nộp bài khi Codex bị chặn. Trận UN6MZ6BN: helper im lặng cuối trận, 7 ticket không được nộp.

**5. Đánh giá chất lượng output, chống hallucination?** (Trung)
- **Trả lời:** Mọi số liệu phải lấy từ việc chạy kịch bản thật. Reviewer context sạch tính lại độc lập và so từng field. Tám gate giữ bài khi còn nghi ngờ, gồm hội đồng cho ticket từ 100 điểm (slide 8).
- **Bằng chứng:**
  - Vòng loại: các ticket answer-only TASK-22/24/25/26 đạt 155/155.
  - Gate REPRO_MISMATCH có sau 8TXN1OBL TASK-28 (đáp án đúng nhưng script crash, 21/40). Cùng đề ở JWIMPSKC đạt 40/40.
- **Chi tiết:** Truy vết qua `progress.ndjson`, trailer HUB-Verified trên commit, và `backlog/<ID>.brief|review|mutation`.

**6. Tối ưu token và credit?** (Trung)
- **Trả lời:** 95–98% input là cache, vì luật chung đặt ở đầu prompt và giống nhau cho mọi agent. Helper soạn brief sẵn để worker ít lượt gọi. Mức suy luận cao chỉ dùng cho review và ticket nặng.
- **Bằng chứng:** Vòng loại 832 điểm với 250.85 credit (số BTC công bố). Các trận gần đây 291–347 credit cho 10–14 ticket (R5LS5W8L, XP2E4OLL).
- **Đã có:** khi cửa sổ 5 giờ vượt 85% (`CREDIT_TIGHT_PCT`), helper ngừng tạo spec agent và reviewer mới cho ticket không phải PI; worker và PI vẫn chạy tiếp. Tổng worker tối đa 8, tính theo RAM.
- **Nói thẳng:** HUB chưa phải đội tiết kiệm credit nhất. Ở QDTIFBCI, PNP được 934 điểm với 162 credit, HUB được 921 với 308. HUB dùng phần dư cho review và hội đồng; đó là đánh đổi có chủ ý, nhưng vẫn còn chỗ để tối ưu. Hạn mức 5 giờ từng chặn trận khi chạy 11–15 agent (UN6MZ6BN, AHKOESPV); bộ điều tốc **dự báo** mức dùng **chưa có**.

**7. Với đề hoàn toàn mới thì sao? Stakeholder và Mana?** (Dũng)
- **Trả lời:** Hai lần gặp đề lạ: đề Python PSCR2A được 784 ở lần đầu, Vendure được 864 ở lần đầu. Mana được helper giữ bằng code: mỗi câu một ý, dưới 350 ký tự, mỗi ticket tối đa 40% quỹ; hỏi người giữ dữ kiện trước người duyệt luật, kèm một đề xuất có số cụ thể. Khi stakeholder bận, worker không đứng chờ: helper theo dõi hàng đợi và gửi câu trả lời cho worker khi có.
- **Bằng chứng:**
  - J4YD65EN: CR-13 tiêu 36/45 Mana trước phút 8, nên CR-14 hết Mana và về 0/106. Chạy lại đúng câu hỏi đó trên bản mới: bị chặn, 0 Mana.
  - Dữ kiện chéo: 0,5 kg chỉ ghi trong BUG-16 nhưng TASK-18 cần. QDTIFBCI TASK-18 30/60, TRKNI2RL 60/60 sau khi helper gửi dữ kiện giữa các ticket.
- **Chi tiết:**
  - Migration: oracle chạy bản Python gốc làm đáp án, khớp 17/17 mẫu, sinh thêm 263 ca.
  - Không nói "nếu sửa thì được bao nhiêu điểm" như một sự thật.
  - Có diễn tập offline trên 7 stack khác nhưng chưa có điểm Grader (phụ lục 27).

**8. Bằng chứng cải tiến có tác dụng? Sao có chỗ ghi 842?** (Dũng)
- **Trả lời:** So cùng đề: đề Python PSCR2A đi từ 784 lên 952 qua bảy trận; trận gần nhất 921 → 952 lấy lại 99 điểm ở PI-19, TASK-18 và CR-17 nhờ các bản sửa gốc. Đề ngân hàng đạt 1000/1000. Pack sửa lỗi chung, không ghi nhớ đáp án; mỗi bản sửa có test đỏ trước (slide 13).
- **Về số 842:** "842 là điểm Grader đội thấy trên màn hình spectator; số chính thức BTC công bố là 832, và đội dùng số của BTC."
- **Nói thẳng:** 952 và 1000 là kết quả trên bộ đề đã gặp. Lần đầu gặp đề lạ, con số là 784 (Python) và 864 (Vendure).

**9. FSoft áp dụng thế nào, lợi ích gì, code khách hàng có an toàn không?** (Tuấn)
- **Trả lời:** Chỉ cần đổi lớp I/O của helper: thay Game Master bằng Jira + GitLab + CI. Agent, skill, tool và gate giữ nguyên. Pilot 4 tuần trên một dự án maintenance, đo:
  - lead time;
  - tỉ lệ PR được merge;
  - số bug lọt;
  - chi phí mỗi ticket.
- **Bảo mật:** Credential chỉ nằm trong bộ nhớ helper; agent chỉ ghi vào worktree riêng, không push. Harness không gắn với một model cụ thể, nên có thể thay bằng model on-prem khi khách yêu cầu.
- **Không hứa trước** phần trăm tiết kiệm. Nói: "đo trong 4 tuần rồi quyết định".
- Nếu đã chạy shadow trước 10/12 thì đọc số ở đây (xem mục TODO bên dưới).

**10. Giới hạn lớn nhất? Vì sao không dùng model mới nhất?** (Dân)
- **Trả lời:** Câu chữ hiểu được hai cách. Spec agent, NOT ASSERT và INTERPRETATIONS giúp phát hiện sớm, nhưng vẫn cần người chốt cách hiểu.
- **Bằng chứng:**
  - 8TXN1OBL mất 10 điểm mỗi ticket ở ba ticket, vì đọc sai cùng một điều khoản.
  - Về model: trận 9CUBGXPW, model mới hơn trả lời lệnh START_GAME bằng một câu từ chối khoảng 150 lần, trận 0 điểm. Đội chọn model bằng đo đạc, không chọn chỉ vì model mới.

## Bốn câu khó mới (thêm ở v12)

**11. PNP thắng các bạn với khoảng một nửa credit, vì sao?** (Dũng, Trung bổ sung)
- **Trả lời:** Đúng. Ở QDTIFBCI, PNP được 934 điểm với 162 credit; HUB được 921 với 308 và đứng thứ 2/4. Đội đã truy từng điểm mất trên spectator: 48 điểm ở PI-19 (về hạng 4 vì deliver từ chối một bản sửa đúng), 51 điểm ở TASK-18 và CR-17 (dữ kiện nằm ở ticket khác).
- **Bằng chứng:** Cùng đề ở TRKNI2RL: 952, ba ticket đó lấy lại 99 điểm (slide 13).
- **Nói thẳng:** credit của HUB cao hơn vì có review và hội đồng. Đó là đánh đổi có chủ ý: điểm xếp trước, credit chỉ được tính khi bằng điểm.

**12. Sửa sau từng trận có phải là học thuộc đề (overfit) không?** (Dân)
- **Trả lời:** Mỗi luật phải trả lời được câu hỏi "có giúp một đề chưa gặp không". Không có luật nào ghi tên ticket hay nghiệp vụ; luật nằm trong code dùng chung và trong PRINCIPLES.md.
- **Bằng chứng:** Lần đầu gặp đề lạ vẫn được 784 (Python) và 864 (Vendure). Dữ kiện chéo được dò bằng các từ hiếm chung giữa các ticket, không theo tên ticket.

**13. Làm sao biết một luật mới không làm hỏng chỗ khác?** (Trung)
- **Trả lời:** Test đỏ trước, rồi mới sửa; sau đó chạy lại cả năm bộ test (reliability, smoke với Game Master giả, tools, oracle, injection drill) trước khi cài lên máy thi.
- **Bằng chứng:** 20 khối reliability mang tên trận gốc, hơn 500 assert. Gate MERGE_BROKEN được replay trên 2.768 merge cũ và chỉ bắt đúng ca cần bắt.
- **Nói thẳng:** test chỉ chặn lỗi đã biết. Lỗi kiểu mới lộ ra ở trận sau, và lại đi vào vòng này.

**14. PI của các bạn có nhanh nhất không?** (Dân)
- **Trả lời:** Chưa phải lúc nào cũng nhanh nhất. PI nhanh nhất của HUB là 1:32 sau khi lộ đề (TRKNI2RL PI-20). Ở PI-19, PNP mất 1:35, HUB 3:22: bản sửa đã xong ở 2:02 nhưng deliver từ chối, đó chính là lỗi đã sửa ở slide 13.
- **Đã làm:** helper tải sẵn dữ liệu công ty trong 6 giây; worker đọc một lần, sửa xong là deliver và helper tự nộp.
- **Nói thẳng:** bản tăng tốc PI mới nhất chưa được đo trong trận. Đội chọn "đủ field trước, nhanh sau": tụt một hạng mất khoảng 8%, một field sai mất khoảng 25%.

## TODO trước khi chốt (tối 9/12)
- [ ] **Shadow run cho FSoft (Q13):** chạy 3–5 ticket trên một repo (repo FSoft nếu được phép, nếu không thì repo open source cùng stack). Đo thời gian, số ticket xong và số PR người review chấp nhận. Có số thì thêm một dòng vào slide 15 hoặc 16 và câu 9.
- [ ] Cập nhật số liệu nếu có trận luyện tập mới trước 9/12: slide 2, 13, 14 và các câu 7, 8, 11, 14.
- [ ] Trận luyện tập kế tiếp kiểm chứng ba thay đổi chưa đo: tăng tốc PI (câu 14), luật ca đầu vào dư cho TASK-12 (dòng vàng slide 13), câu trả lời stakeholder bị bỏ nhầm (chỉ nói bằng lời; slide "Sau 30/11" đã bỏ). Có kết quả thì đổi dòng vàng ở slide 13 thành xanh.
- [ ] Nếu đến 9/12 pack đã có watchdog tự nộp bài hoặc bộ điều tốc dự báo: sửa ô đỏ ở slide 9 và các câu 4, 6.
- [ ] Clip khoảng 20 giây cho chương 2 (Q15): cắt từ bản ghi một trận luyện tập. Slide 4 phải vẫn đủ ý nếu clip không chạy.

## Lịch tập
| Ngày | Việc |
|---|---|
| 8/12 | 2 lượt chạy toàn bộ có bấm giờ, mỗi người đọc đúng phần mình |
| 9/12 | 2 lượt nữa, cộng 1 phiên Q&A giả: 6 câu khó trong 5 phút, **Dân tập vai điều phối: giao câu cho đúng người, chỉ tự trả lời câu thiết kế**. Tối 9/12 chốt số liệu. |
| 10/12 | Build lại, xuất PDF, nộp trước 15:00 |
| 11/12, 10:15 | Trung điền câu "live" trong lúc chờ tới lượt |
