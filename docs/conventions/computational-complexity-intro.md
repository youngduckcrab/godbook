# 계산 복잡도 입문 (`computational-complexity-intro`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`. 기호열은 `mathematical-logic-intro.md`, 단어·언어·오토마톤은 `automata-and-formal-languages.md`, 부분 재귀 함수와 정지 집합은 `computability-and-incompleteness.md`, 다대일 환원은 `computability-2.md`, 안정집합과 여그래프는 `ramsey-and-probabilistic-method.md`, 강한 판정은 `primality-and-factoring.md` 에 있다.

## 강의 전체에서 지킨 것

- 9단원 60항목(정의 15, 보조정리 1, 명제 2, 정리 41, 따름정리 1). 분야는 모두 `computer-science`. **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택 포함)를 쓰지 않았다.** 골라야 하면 가장 작은 수나 사전순으로 가장 앞의 단어를 잡는다.
- **"수"는 0 이상인 정수**이다. 시간과 공간의 함수 T, s, S 는 수에서 수로 가는 함수이다.
- **튜링 기계의 글자와 상태는 모두 정수**이다. 그래서 기계 전체가 집합이 되고 기계를 단어로 적을 수 있다. 정수가 아닌 이름(순서쌍, 단어)을 쓴 기계는 단사로 정수에 옮긴 것으로 읽는다(`turing-machine` (4)).
- **입력 알파벳은 □ 와 ▶ 가 없는 정수의 유한집합**이고 **공집합도 허락한다**. 알파벳이 필요한 말은 "A 위의 언어 L"로 쓴다. 𝖯, 𝖭𝖯 따위의 모임은 알파벳을 가리지 않지만 **환원 ≤_p 와 "완전"은 두 알파벳을 정해 두고** 말한다.
- **O 기호를 쓰지 않고 상수를 적는다.** "**다항식으로 유계**"는 늘 C n^d + C 이하인 수 C, d 가 있다는 뜻이다. DTIME, NTIME, DSPACE, NSPACE 의 정의에는 C·T(n) + C 의 상수가 이미 들어 있다.
- 다항 시간의 증명은 기계를 짜지 않고 **2단원의 도구 상자(PF, CL, BR, BF, LO, BA)를 번호로 인용**한다. 공간의 증명은 IT(공간 S 로 실행된다)와 MP(머리 프로그램)를 인용한다.
- 관계도 𝖯 에 속한다고 말한다(R ⊆ A₁^* × ⋯ × A_r^*). 수는 1 의 줄 1^n 이나 이진 표기 bin(n) 으로 넣고, **어느 쪽인지 늘 밝힌다**.
- 걸음 수는 처음 배치(머리가 모두 칸 0)에서 센다. **공간은 작업 테이프(테이프 2 이후)만** 센다. 예외는 `space-hierarchy-theorem` 이다(아래 "조심할 것").
- 𝖯 ≠ 𝖭𝖯 같은 풀리지 않은 물음은 "알려지지 않았다"고만 쓰고, 정리에는 "~인 것은 정확히 𝖯 = 𝖭𝖯 일 때이다" 꼴로만 넣는다.

## 증명 안의 줄임말

증명의 첫 문단이 "…의 번호는 "CL"을 붙여 인용한다"고 밝히고 쓴다. **그 항목의 증명 안에서만 통하는 약속이고** 진술, 직관, 다른 항목에서는 쓰지 않는다. 새 항목도 아래 글자를 그대로 쓰고 첫 문단에서 다시 밝힌다.

| 줄임말 | 항목 | 줄임말 | 항목 |
|---|---|---|---|
| TM | `turing-machine` | TS | `time-and-space-of-a-turing-machine` |
| BT | `building-turing-machines` | ST | `single-tape-simulation` |
| PF | `polynomial-time-function` | CL | `closure-of-polynomial-time-functions` |
| BR | `bounded-recursion-on-notation` | BF | `basic-polynomial-time-functions` |
| LO | `polynomial-time-list-operations` | BA | `polynomial-time-binary-arithmetic` |
| MD | `code-of-a-turing-machine` | CU | `clocked-universal-function` |
| GR | `codes-of-graphs-and-reachability` | NP | `class-np` |
| PR | `polynomial-time-reduction` | NC | `np-complete-language` |
| CF | `cnf-formula` | CT | `computation-tableau` |
| FS | `satisfiability-of-propositional-formulas` | SD | `search-and-decision-for-sat` |
| SS | `subset-sum-problem` | SC | `space-complexity-classes` |
| IT | `iteration-in-bounded-space` | MP | `multihead-programs` |
| LR | `log-space-reduction` | RC | `reachability-is-nl-complete` |
| QB | `quantified-boolean-formula` | OM | `oracle-turing-machine` |
| BC | `boolean-circuit` | PP | `polynomial-size-circuits` |
| PH | `polynomial-hierarchy` | RB | `randomized-polynomial-time` |
| ER | `error-reduction-for-bpp` | HS | `graph-homogeneous-set` |
| CO | `graph-coloring` | PW | `power-of-a-real-number` |
| SP | `strong-probable-prime` | | |

- **항목마다 다른 것 둘**: `exponential-time` 은 `polynomial-time-reduction` 과 `np-complete-language` 에서 EX, `time-hierarchy-theorem` 에서 ET 이다. **TS 는 `satisfiability-of-propositional-formulas` 에서만 `three-sat-is-np-complete`** 이다.
- 줄임말과 글자가 같은 것: 산세리프 𝖭𝖯, 𝖯𝖧 는 언어의 모임이고 NP (2), PH (6)은 항목의 번호이다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 튜링 기계 | $M = (k, \Gamma, Q, q_0, H, \delta)$ | `turing-machine`. k ≥ 1 은 테이프의 개수, H 는 멈춤 상태의 집합. 결정적이고, 멈춤 배치의 다음 배치는 자기 자신이다 |
| 정해 둔 글자 | $\blacktriangleright, \square, 0, 1, \#$ 와 `, ; + -` | 같은 항목. 차례로 정수 −2, −1, 0, 1, 2, 3, 4, 5, 6. **▶ 는 칸 0 에만** 있다. 자료 글자는 Γ − {□, ▶} |
| 배치, 다음 배치 | $c = (q, \tau, p)$, $M(c)$, $M^t(c)$ | 같은 항목. τ 는 테이프, p 는 머리의 자리. 위첨자 t 는 되풀이의 횟수 |
| 단어를 적은 테이프, 읽은 단어, 처음 배치 | $\operatorname{tape}(w)$, $\operatorname{out}(\tau)$, $I_M(x_1, \dots, x_r)$ | 같은 항목. out 은 칸 1 부터 첫 □ 앞까지. r ≤ k |
| 단어의 열과 길이 | $\vec{x}$, $\lvert \vec{x} \rvert$ | `time-and-space-of-a-turing-machine`. 길이는 단어들의 길이의 합 |
| 시간 | $\operatorname{DTIME}(T)$, $q_+$, $q_-$ | 같은 항목. q₊ 는 수용 상태, q₋ 는 거부 상태 |
| 쓴 칸의 수 | $u_i(t)$ | 같은 항목. 머리가 간 가장 먼 자리 + 1 |
| 더미 배치 | $\mathcal{W}_k$, $[\![q, w]\!]$, $[\![q, w]\!]_0$, $\operatorname{top}$ | `building-turing-machines`. 테이프를 더미로 쓴다. 둘째는 머리가 모두 칸 0 |
| 다항 시간 함수와 언어 | $\mathsf{FP}$, $\mathsf{P}$ | `polynomial-time-function`. 다항 상한은 P(n) = C n^d + C (**C, d ≥ 1**) |
| 글자 앞과 뒤, 묶은 단어 | $\operatorname{before}_c$, $\operatorname{after}_c$, $\langle x_1, \dots, x_r \rangle_c$, $\operatorname{part}_i$ | `closure-of-polynomial-time-functions` (7)(8). c 는 어느 단어에도 나오지 않는 글자 |
| 자리의 함수 | $\operatorname{take}$, $\operatorname{drop}$, $\operatorname{at}$, $\operatorname{put}$ | `basic-polynomial-time-functions` (3). 자리는 **둘째 변수의 길이**로 준다 |
| 블록 부호 | $\varphi$, $\operatorname{unblock}_\varphi$ | 같은 항목 (5). 글자마다 길이 m 인 단어를 주는 단사에서 만든다 |
| 목록 | $[x_1, \dots, x_m]_c$, $\operatorname{list}_c$, $\operatorname{item}_c$ | `polynomial-time-list-operations`. **항마다 끝에 c 를 쓴다**: 빈 목록은 ε, [ε]_c = c. takeL, dropL, putL 은 항 단위 |
| 이진 표기 | $\operatorname{bin}(n)$, $\operatorname{bin}_r(n)$ | `polynomial-time-binary-arithmetic`. **bin(0) = ε**. bin_r 는 길이를 r 로 맞춘 것(n < 2^r). 되돌리는 값 val 은 `examples-of-finite-automata` (3)의 것 |
| 단어의 번호 | $\operatorname{word}(j)$ | 같은 항목 (7). j ≥ 1. bin(j) 에서 첫 1 을 지운 것 |
| 기계의 부호 | $\operatorname{desc}(M)$, $M_w$, $M_{\mathrm{rej}}$ | `code-of-a-turing-machine`. 표준 기계(테이프 하나)에만. **모든 w ∈ {0, 1}^\* 가 기계 M_w 를 뜻한다**(앞부분에 부호가 없으면 M_rej) |
| 배치의 부호와 보편 함수 | $\operatorname{conf}_K$, $\operatorname{step}$, $\operatorname{run}$, $\operatorname{clock}(w, x, z)$ | `clocked-universal-function`. clock 은 M_w 가 x 를 \|z\| 걸음 안에 수용하면 1, 거부하면 0, 아니면 ε |
| 유향그래프와 부호 | $D = (V, E)$, $D_G$, $\langle D \rangle$, $\langle G \rangle$ | `codes-of-graphs-and-reachability`. ⟨D⟩ = 1^m#a#, a 는 인접한지를 적은 길이 m² 인 단어. ⟨G⟩ = ⟨D_G⟩ |
| 검증기 | $(R, C, d)$ | `class-np`. 증명서는 y ∈ {0, 1}^\*, \|y\| ≤ C\|x\|^d + C |
| 언어의 모임 | $\mathsf{NP}$, $\mathsf{coNP}$, $\mathsf{EXP}$ | `class-np`, `exponential-time`. 늘 산세리프 |
| 채운 언어 | $\operatorname{Pad}_q(L)$ | `exponential-time` (3) |
| 비결정적 기계 | $N^e(c)$, $N_0$, $N_1$, $\operatorname{NTIME}(T)$ | `nondeterministic-turing-machine`. 전이함수가 둘이고 선택 단어 e ∈ {0, 1}^\* 가 고른다 |
| 환원 | $L \le_{\mathrm{p}} K$, $L \le_{\mathrm{L}} K$ | `polynomial-time-reduction`, `log-space-reduction`. p 는 소수가 아니다 |
| CNF 와 부호 | $C$, $\langle C \rangle$, $m(C)$, $v_g$, $U$ | `cnf-formula`. m(C) 는 나오는 번호의 최댓값, v_g 는 단어 g 가 주는 할당, U = {1, `,`, `;`, `+`, `-`} |
| 고정한 CNF | $C[w]$ | `search-and-decision-for-sat`. 처음 \|w\| 개의 변수의 값을 w 로 정한 것 |
| 논리식의 부호 | $\langle A \rangle$, $G$ | `satisfiability-of-propositional-formulas`. 폴란드 표기. 알파벳 G 는 여섯 기호 ṗ, ⊥̇, ¬̇, ∧̇, ∨̇, →̇ (7–12)와 1 |
| 문제의 언어 | $\mathrm{SAT}$, $\mathrm{3SAT}$, $\mathrm{REACH}$, … | 곧은 글자. 아래 "문제의 이름" |
| 수의 목록의 부호 | $\operatorname{nums}(a_1, \dots, a_r)$ | `subset-sum-problem`. 이진 표기의 목록 |
| 공간 | $\operatorname{DSPACE}(s)$, $\operatorname{NSPACE}(s)$ | `space-complexity-classes`. 입력을 고치지 않는 기계의 작업 테이프만 센다 |
| 로그에 해당하는 함수 | $\ell(n)$ | 같은 항목. n < 2^r 인 가장 작은 r = \|bin(n)\|. ℓ(0) = 0 |
| 공간의 모임 | $\mathsf{L}$, $\mathsf{NL}$, $\mathsf{coNL}$, $\mathsf{PSPACE}$, $\mathsf{NPSPACE}$ | 같은 항목. coNL 은 `immerman-szelepcsenyi-theorem` |
| 작은 공간의 배치 | $\mathcal{K}_S(x)$ | 같은 항목 (4) |
| 되풀이, 계수기 | $\operatorname{it}$, $\operatorname{tick}$ | `iteration-in-bounded-space` (5)(7) |
| 머리 프로그램의 묶음의 값 | $\overline{V}$, $x[p]$ | `multihead-programs`. 변수 r 개를 n + 2 진법의 자리로 읽은 수. x[p] 는 입력의 자리 p 의 글자 |
| 한정 기호가 붙은 식 | $\Psi = (Q, A)$, $\Psi(g)$, $G_{\mathrm{Q}}$ | `quantified-boolean-formula`. **i번째 한정 기호는 언제나 p_i 를 묶는다** |
| 대각 언어 | $D_S$, $D^{\mathrm{sp}}_S$ | `time-hierarchy-theorem`, `space-hierarchy-theorem` |
| 신탁을 쓰는 계산 | $M^B$, $M_\circ$, $\mathsf{P}^B$, $\mathsf{NP}^B$ | `oracle-turing-machine`. **위첨자 B 는 언어**이고 거듭제곱이 아니다. (M^B)^t 의 t 는 되풀이 |
| 회로 | $C = (n, (g_1, \dots, g_s), (o_1, \dots, o_m))$, $V_C(x)$, $C(x)$, $\langle C \rangle$ | `boolean-circuit`. **크기 s 는 게이트의 개수이고 입력은 세지 않는다**. V_C(x) 는 입력과 게이트의 값을 늘어놓은 단어 |
| 다항식 크기의 회로 | $\mathsf{P/poly}$ | `polynomial-size-circuits`. **{0, 1} 위의 언어만** |
| 번갈아 놓은 한정 기호 | $\mathcal{E}(Y_1, \dots, Y_k; S)$, $\mathcal{U}(Y_1, \dots, Y_k; S)$ | `polynomial-hierarchy`. 𝓔 는 "있다"로, 𝓤 는 "모든"으로 시작한다 |
| 다항 위계 | $\Sigma_k^{\mathrm{p}}$, $\Pi_k^{\mathrm{p}}$, $\mathsf{PH}$ | 같은 항목. **위첨자 p 를 늘 단다** |
| 동전 단어의 확률 | $\Pr_{\lvert r \rvert = m}[E(r)]$ | `randomized-polynomial-time`. {0, 1}^m 의 균등 확률공간의 확률 |
| 무작위 계산의 모임 | $\mathsf{RP}$, $\mathsf{coRP}$, $\mathsf{BPP}$ | 같은 항목. 문턱은 (1/2, 0), (1, 1/2), (2/3, 1/3) |
| 자리마다 더하기 | $r \oplus u$ | `sipser-lautemann-theorem`. 길이가 같은 0/1 단어 |

**문제의 이름**: REACH(유향그래프의 도달), BH(시간이 정해진 정지 문제), SAT, 3SAT, FSAT(논리식의 만족가능), TAUT(항진식), STABLE(안정집합), CLIQUE, VC(꼭짓점 덮개), 3COL(3-색칠), DHC(방향이 있는 해밀턴 사이클), HC(해밀턴 사이클), SUBSETSUM, PARTITION, KNAPSACK, TQBF. 모두 부호인 단어의 언어이고 정해진 알파벳이 있다: 그래프의 것은 {0, 1, #}, CNF 의 것은 U, 논리식의 것은 G, QBF 의 것은 G_Q.

**항목 안에서만 쓰는 이름**(다른 항목과 글자가 겹치는 것만): U 는 CNF 의 알파벳이면서 {1^x : x ∈ K}(`polynomial-size-circuits`, `bpp-in-polynomial-space`)이고, U_B 는 `oracle-separating-p-from-np` 의 언어, U_i 는 `tqbf-is-pspace-complete` 의 블록이다. Q 는 상태의 집합, 회로의 부호의 알파벳, QBF 의 앞머리이다. κ 는 재귀(`iteration-in-bounded-space`)와 신탁 기계의 번호(`oracle-turing-machine`), S 는 시간·공간의 함수, 안정집합, 동전 단어의 집합, S(D)(`hamiltonian-cycle-problem`)이다. H 는 멈춤 상태의 집합, `ladner-theorem` 의 함수, `most-boolean-functions-need-large-circuits` (4)의 언어이다. ⟨C⟩ 는 CNF 와 회로 두 가지이다.

## 용어

- **기계**: **걸음**, **멈춘 시각**, **수용한다**·**거부한다**, **T 시간 안에 결정한다**·**계산한다**, **입력을 고치지 않는다**(입력 테이프에 쓰지 않고 입력 바로 뒤의 빈칸을 넘지 않는다). "받아들인다"는 오토마톤에, "수용한다"는 튜링 기계에 쓴다.
- **프로그램**(`building-turing-machines`)은 멈춤 상태가 하나인 기계이고 "V 위에서 F 를 걸음 수 t 로 실행한다"로 하는 일을 말한다. **깨끗한 프로그램**(`polynomial-time-function` (2))은 입력을 그대로 둔 채 값을 출력 테이프에 쓰고, 빌린 테이프를 비워 돌려준다.
- **튜링 계산한다**(`turing-machines-and-partial-recursive-functions`)는 1^x 로 적은 수의 부분함수에 쓰는 말이다. 이 사이트의 "계산 가능"의 정의는 여전히 재귀 함수이고, 그 항목의 (2)가 둘이 같다는 정리이다.
- **증명서**(certificate)와 **검증기**: "증인"이라 하지 않는다(계산 가능 열거 집합의 증인과 겹친다).
- **아래로 닫혀 있다**: 다항 시간 환원(또는 로그 공간 환원)에 대하여. 어느 환원인지 앞에 밝힌다.
- **𝒞 어려움**·**𝒞 완전**: ≤_p 로 정한다. **NL 어려움·NL 완전만 ≤_L** 로 정한다(`reachability-is-nl-complete`). "완전"을 혼자 쓰지 않는다. **"P 완전"은 ≤_p 기준이라 뜻이 자명하다**(`np-complete-language` (5)의 (iii)). 로그 공간 환원으로 정한 P 완전은 이 사이트에 없다.
- **리터럴** (s, i), **절**, **CNF**: 모두 유한한 열이고 집합이 아니다(순서와 겹침을 센다). **3SAT 의 절은 길이가 정확히 3** 이고 리터럴이 겹쳐도 된다. 빈 절은 만족되지 않고, 빈 CNF 는 늘 만족된다.
- **계산표**(`computation-tableau`)는 줄이 시각, 칸이 테이프의 자리인 표이다. **국소 규칙**은 위 세 칸이 아래 한 칸을 정하는 규칙이다.
- **클리크**(`stable-set-clique-and-vertex-cover-problems`)는 "서로 인접한 꼭짓점의 집합"의 다른 이름이고 **이 강의에서만** 쓴다.
- **방향이 있는 해밀턴 사이클**은 유향그래프에만 쓰고 길이 2 도 된다. "해밀턴 회로"라 하지 않는다.
- **공간 S 로 실행된다·얻어진다·판정된다**, **s-공간 걸음**, **다항 공간 걸음**(`iteration-in-bounded-space`)은 칸만 세고 **걸음 수에는 조건이 없다**.
- **머리 프로그램**, **글자 프로그램**: 테이프 없이 입력 위의 자리만 기억하는 프로그램. 𝖫 과 𝖭𝖫 의 증명은 이것으로 한다.
- **공간 구성 가능**(`savitch-theorem`): s ≥ ℓ 이고 1^{s(|x|)} 가 s-공간 걸음으로 얻어진다.
- **묻는다**, **바탕 기계**, **판정하는 신탁 튜링 기계**(`oracle-turing-machine`): 한 번 묻는 데 한 걸음이 든다.
- **k번째 단으로 무너진다**(`collapse-of-the-polynomial-hierarchy`), **조언**(`polynomial-size-circuits` (3)), **가장 작은 회로**. **사전순**은 이 강의에서 **길이가 짧은 것이 먼저**이다.
- **동전 단어**, **(α, β)-판정**, **토막**, **걸러 낸다**(`compositeness-is-in-rp`: r 를 밑으로 읽으면 n 이 강한 판정을 통과하지 못한다). "판정"만 쓰면 결정한다는 뜻과 섞이므로 (α, β)를 붙인다.
- **래드너**, **새비치**, **이머만–셀렙체니**, **카프–립턴**, **애들먼**, **시프서–라우테만**, **쿡–레빈**으로 적는다. "라드너"는 별칭에만 있다.

## 다른 강의와 겹치는 이름과 기호

- **오토마타와 형식언어**: **배치**, **멈춤 배치**, **걸음**은 계수기 기계(`counter-machine`)와 푸시다운 오토마톤에도 있다. **계산 기록**(`computation-history-grammars`)은 배치를 이어 적은 단어이고 여기의 **계산표**와 다르다. 이어 붙이기의 F^σ 는 `building-counter-machines` 에도 있다. **CNF 는 논리곱 표준형이고 촘스키 정규형이 아니다.** ⇝ 는 거기서 ε-이동(`epsilon-transitions`), 여기서 배치 사이의 ⇝_x(`reachability-is-nl-complete`)이다. **위에 있다**, **품는다**는 `turing-machine` (5)의 말이다.
- **계산 가능성과 불완전성 정리·계산 가능성 2**: **환원** ≤_m(`many-one-reduction`)은 재귀 함수로, ≤_p 는 다항 시간 함수로 한다. 이어 주는 것은 `polynomial-time-reduction` (7)이다. **Σ_k^p, Π_k^p** 는 산술 위계 Σ⁰ₙ, Π⁰ₙ(`arithmetical-hierarchy`)이나 논리식 Σₙ 과 다르다. **완전**은 다대일로 완전한 집합에도 쓴다. 산세리프 𝖯𝖠, 𝖰 는 이론이다. 부분 재귀 함수의 모임 \operatorname{P}(`partial-recursive-function`)는 곧은 글자이다. 정지 집합 K 는 그 강의의 것을 그대로 쓴다.
- **소수 판정과 소인수분해**: 그 강의의 걸음(`euclidean-algorithm-step-count`)은 나눗셈의 횟수이고 여기의 걸음은 기계의 한 동작이다. **"다항 시간"의 뜻은 이 강의가 정한다.** 그 강의의 **꼬리**(되풀이 전의 토막), **통과한다**(판정)와 여기의 꼬리(`ladner-theorem`), "확인을 통과한다"(`search-and-decision-for-sat`)는 다르다. 프라트 증명서는 없다.
- **양자 정보와 양자 계산 입문**: **게이트**와 **회로**(`quantum-circuit`)는 거기서 작용소의 열, 여기서 0/1 의 셈이다. 게이트의 집합 𝒢 와 𝒢_p 도 다르다. **직선 프로그램**(`reversible-computation-of-functions`)은 불 회로에 가깝지만 정의가 따로이고 서로 인용하지 않는다. **위상 게이트** 𝖯(α)(`controlled-gates`)는 𝖯 와 같은 글자이다. "한 번 묻는다"(`quantum-query-algorithm`)는 함수를, 여기의 "묻는다"는 언어를 묻는다. 비트열의 덧셈을 거기서는 + 로, 여기서는 ⊕ 로 쓴다.
- **부분순서집합과 매트로이드·조합론과 그래프 이론·회로망**: 매트로이드의 **회로**(`circuits-of-a-matroid`), **오일러 회로**(`euler-circuit-theorem`), 전기회로망은 불 회로와 관계없다. **고리**는 매트로이드의 것도 있다. 유향그래프의 **화살표**, **걸음**은 그래프의 것(`walk-and-path-in-a-graph`)과 정의가 따로이고 D_G 로 잇는다. **덮는다**(`sipser-lautemann-theorem`)는 꼭짓점 덮개나 순서의 ⋖ 가 아니라 민 집합들의 합집합이 전체라는 뜻이다. **아래로 닫혀 있다**는 순서집합의 시작 마디와 다르다.
- **램지 이론과 확률론적 방법**: 안정집합, 여그래프, ω(G), α(G) 는 `graph-homogeneous-set` 의 것이다. 그 강의는 "클리크"를 쓰지 않는다.
- **스펙트럼 그래프 이론**: **불 함수**는 `sensitivity-of-boolean-functions` 의 말이다. 이 강의는 "{0, 1}^n 에서 {0, 1} 로 가는 함수"라 쓰고 불 함수를 정의하지 않는다.
- **부호 이론**: `hamming-code` 의 **bin 은 방향이 반대**이다: 거기서 bin(101) = 5 는 0/1 열을 수로 읽은 값이고(여기의 val 에 해당한다), 여기의 bin(5) = 101 은 수를 적은 단어이다. H_C(3COL 의 그래프)는 순환 부호의 H_C 와 글자가 같다. **완전 부호**(`perfect-code`)와 NP 완전, **블록 부호**(두 뜻), 부호(code)와 부호어를 구별한다.
- **집합론 2**(`set-theory-2.md`): dig_α(`cantor-normal-form`)는 서수의 표준형의 계수 함수이고 여기의 숫자 dig, dig_b 와 다르다.
- **게임이론 입문**: 0 이상인 정수 사이의 ⊕ 는 님 합(`nim-addition`)이고, 0/1 단어 사이의 ⊕ 는 여기의 것이다. list_c 와 list(`nash-existence-theorem`)는 다르다. R^{maj} 의 maj 와 다수결 maj 도 다르다.
- **범주론 입문**: 당김의 모양을 정하는 범주 𝖯(`pullback`)와 글자가 같다.
- **수리논리 입문**: 할당과 만족은 그대로 쓴다. 논리식의 부호 ⟨A⟩ 는 단어이고 기호열 ⟨p_n⟩(`propositional-formula`)과 다르다. **번호**는 변수의 번호이다. QBF 의 한정 기호는 명제 변수에 걸리고 1차 논리의 것이 아니다.
- **람다 계산과 유형론 입문**(`lambda-calculus-and-types-intro.md`): run_k(`lambda-definable-functions-are-partial-recursive`)와 항 𝗌𝗍𝖾𝗉(`booleans-and-pairs-as-lambda-terms`)은 `clocked-universal-function` 의 run, step 과 다르다. 출처 `coq-library-complexity` 의 "람다 계산 L"은 그 강의의 베타 축약 그대로가 아니다.
- **매듭 이론 입문**: 삼색 칠하기(`tricoloring-examples`)는 변의 폭스 색칠이고 3COL 은 꼭짓점의 색칠이다.
- **힐베르트 공간·동역학계 입문**: "S 를 u 로 민 것"은 밀기 작용소(`operators-on-sequence-spaces`)나 밀기 사상(`shift-map`)이 아니라 r ⊕ u ∈ S 인 r 의 집합이다.
- **그뢰브너 기저·무리수와 초월수**: 사전식 순서 ⪯_lex 는 길이가 정해진 지수 벡터나 복소수의 것이다. 여기의 사전순은 길이를 먼저 본다.
- **퀴버의 표현론 입문**(`quiver-representations-intro.md`): 퀴버의 화살표는 집합 Q₁ 의 원소라 겹화살표가 있을 수 있다. 여기의 유향그래프의 **화살표**는 순서쌍이다. 𝖫_k 는 크로네커 퀴버의 표현이다.
- **그 밖의 글자**: 산세리프 𝖫 은 행렬군과 리 대수의 국소 로그 𝖫_n, 수치해석의 차분작용소, 랜덤워크의 𝖫_{2m} 에도 있다. 여기의 𝖫 은 언어의 모임이고 첨자가 없다. step(`koebe-square-root-step`)도 글자만 같다.
- 암호론 입문(`cryptography-intro.md`)은 이 강의의 불 회로의 크기로 공격자를 잰다. 거기의 증거(증명자가 아는 것)와 이 강의의 증명서, 거기의 상태(질문 사이에 나르는 단어)와 기계의 상태는 다르다.
- **학습이론 입문**(`learning-theory-intro.md`): 꼭짓점 덮개의 언어 VC 와 VC 차원(`vc-dimension`)은 관계없다.
- **알고리즘 입문**(`algorithms-intro.md`)은 유향그래프·화살표·걸음·D_G(`codes-of-graphs-and-reachability` (1))를 그대로 빌린다. 거기의 알고리즘의 걸음은 세기로 정한 일이고 튜링 기계의 걸음이 아니며, val(f)는 흐름의 값이다.
- **관계의 폐포와 불 대수**(`boolean-algebra-and-relations.md`): 리터럴을 거기서는 **글자**라 하고, **최대항 표준형**은 절마다 모든 변수가 있는 논리곱 표준형이다.

## 증명되어 번호로 인용하는 것

계산 복잡도 입문 1단원(튜링 기계)에서 증명되어 번호로 인용하는 것: `turing-machine`의 (1)–(5) ((1) 걸음 (2) 멈춤 (3) 한 걸음에 한 칸 (4) 이름 바꾸기 (5) 큰 기계 안의 작은 기계), `time-and-space-of-a-turing-machine`의 (1)–(4) ((1) 계산과 결정 (iii)(iv) χ_R 과 잇기 (2) 다항식으로 유계인 함수: (ii) 합과 곱 (iii) 합성 (iv) 다항 상한 (3) DTIME: (i) 상수배 (4) 쓴 공간), `turing-machine-examples`의 (1)–(5) ((2) 두 테이프로 회문을 3n + 4 걸음에 (3) 테이프 하나로 (4) 멈추지 않는 기계), `building-turing-machines`의 (1)–(10) ((1) 잇기 (3) 이어 하기 (4) 갈래 (5) 되풀이 (7) 테이프 옮기기 (8) 부품: (i) 붙이기 (ii) 비우기 (iii) 뒤집어 옮기기 (iv) 복사 (v) 같은지 보기 (9) 머리를 끝과 처음으로 (10) 칸), `single-tape-simulation`의 (1)–(6) ((3) **시간 (2k + 5)(n + h + 1)² 이하** (4) 칸 (6) 결정과 계산), `turing-machines-and-partial-recursive-functions`의 (1)–(5) ((2) **부분 재귀인 것과 튜링 계산되는 것은 같다** (3) 배치는 원시 재귀 (4) 정지 문제 (5) 결정가능 집합과 단항 언어).

2단원(다항 시간의 도구 상자)에서 증명되어 번호로 인용하는 것: `polynomial-time-function`의 (1)–(6) ((1) 출력의 길이 (2) 깨끗한 프로그램 (3) 부품으로 쓰기 (4) 공역과 제한 (5) 결정한다: (i) χ_R (ii) DTIME(n^d) 와 테이프 하나 (6) 처음의 예), `closure-of-polynomial-time-functions`의 (1)–(8) ((1) 합성 (2) 자리 바꾸기 (3) 경우 나누기 (4) 논리 연산과 대입 (5) 유한 개 (6) 알파벳 늘리기 (7) before, after (8) 묶기와 풀기), `bounded-recursion-on-notation`의 (1)–(6) ((1) **길이가 유계인 재귀** (2) 여러 값을 함께 (3) 되풀이 (4) 가정이 저절로 성립하는 꼴 (5) 가정을 뺄 수 없다 (6) 앞에서부터), `basic-polynomial-time-functions`의 (1)–(7) ((1) 끝 글자와 준동형 (2) 길이의 계산: (iv) 1^{Cn^d+C} (3) take, drop, at, put, 채우기 (4) 견주기 (5) 블록 부호 (6) **정규언어는 𝖯 에 속한다** (7) 정규언어가 아닌 예), `polynomial-time-list-operations`의 (1)–(8) ((1) 목록의 기본 (2) 모으기 (i)–(iv) (3) 항마다 바꾸기 (4) 세기와 유계 한정 (5) 첫 번째와 가장 큰 것 (6) 거르기 (7) 항 견주기 (8) 겹 목록), `polynomial-time-binary-arithmetic`의 (1)–(7) ((1) 이진 표기 (2) 네 가지 셈과 견주기 (3) 1 의 줄과 이진 표기 (4) 목록의 합 (5) **법 거듭제곱** (6) 2 를 모두 떼기 (7) 단어의 번호), `code-of-a-turing-machine`의 (1)–(5) ((1) 표준 꼴로 (2) 부호는 기계를 정한다 (3) 읽기 (4) **부호 늘이기**: 길이가 \|desc(M)\| 이상인 모든 수를 길이로 갖는 단어가 M 을 뜻한다 (5) 기계의 번호), `clocked-universal-function`의 (1)–(7) ((2) 한 걸음 (3) t걸음 (4) **clock ∈ 𝖥𝖯** (5) 수용·거부·멈춤의 관계 (6) 𝖯 의 특징짓기 (7) 시간을 아는 언어).

3단원(P 와 NP)에서 증명되어 번호로 인용하는 것: `codes-of-graphs-and-reachability`의 (1)–(4) ((1) 걸음: (ii) 길이 \|V\| − 1 이하 (iii) D_G (2) 부호: (i) 길이 m² + m + 2 (iii) 화살표의 관계 (iv) 부호 만들기 (3) **REACH ∈ 𝖯** (4) 이분 그래프), `class-np`의 (1)–(7) ((1) 알파벳 (2) 증명서의 길이: (i) 정확한 길이 (iii) 일반 상한 (3) 다른 알파벳과 여러 개의 증명서 (4) 𝖯 ⊆ 𝖭𝖯 (5) 합집합과 교집합 (6) 𝖼𝗈𝖭𝖯 (7) 합성수, k-색칠), `exponential-time`의 (1)–(4) ((2) EXP (3) 채우기 (4) 𝖭𝖯, 𝖼𝗈𝖭𝖯 ⊆ 𝖤𝖷𝖯), `nondeterministic-turing-machine`의 (1)–(3) ((1) 선택 단어 (2) 갈래가 b 개인 기계 (3) **𝖭𝖯 와 NTIME(n^d)**), `polynomial-time-reduction`의 (1)–(7) ((1) 알파벳 (2) 반사와 추이 (3) 여집합 (4) 아래로 닫힌 모임 (5) 공집합과 전체 (6) 0 과 1 로 옮기기 (7) 다대일 환원), `np-complete-language`의 (1)–(6) ((1) 확인할 것 줄이기 (2) **옮기기**: (i) (3) **한 언어가 모임 전체를 정한다**: (ii) 𝖯 = 𝖭𝖯 (iii) 𝖭𝖯 = 𝖼𝗈𝖭𝖯 (4) 여집합 (5) 공집합과 전체 (6) 0 과 1 로), `bounded-halting-is-np-complete`의 (1)–(4) ((3) BH 는 NP 완전, (iv) {0, 1} 위의 NP 완전 언어 (4) 증명서의 길이를 정하면 𝖯).

4단원(쿡–레빈 정리)에서 증명되어 번호로 인용하는 것: `cnf-formula`의 (1)–(6) ((1) 부호의 문법 (2) 뽑기 (3) 만족을 정하는 것: (iii) CC′ (iv) 번호 바꾸기 (4) 만족의 판정: (iii) SAT, 3SAT ∈ 𝖭𝖯 (5) 논리식으로 읽기 (6) 유한 개의 비트에 대한 조건을 CNF 로), `computation-tableau`의 (1)–(6) ((1) 국소 규칙 (3) 충분한 폭 (4) 첫 줄 (5) 첫 줄과 규칙이 표를 정한다 (6) 표에서 읽는 것), `cook-levin-theorem`의 (1)–(5) ((1) 검증 자료 (2) **환원, SAT 은 NP 완전** (3) 만족하는 할당은 계산표이다: (iii) 할당과 증명서의 전단사 (4) 할당에서 증명서 읽기 (5) SAT ∈ 𝖯 ⇔ 𝖯 = 𝖭𝖯), `three-sat-is-np-complete`의 (1)–(6) ((1) 크기 (2) 제한 (3) 확장 (4) 만족가능성 (5) **환원, 3SAT 은 NP 완전** (6) 𝖯 = 𝖭𝖯), `satisfiability-of-propositional-formulas`의 (1)–(7) ((1) 부호의 문법 (2) 값 계산 (3) 자리의 부분식 (4) 부분식마다 변수 하나 (5) 환원 (6) **FSAT 은 NP 완전, TAUT 는 coNP 완전** (7) 큰 물음), `search-and-decision-for-sat`의 (1)–(4) ((1) 고정하기 (2) 아무 판정 함수로 찾기 (3) SAT (4) **𝖯 = 𝖭𝖯 이면 증명서도 다항 시간에 찾는다**).

5단원(NP 완전 문제들)에서 증명되어 번호로 인용하는 것: `stable-set-clique-and-vertex-cover-problems`의 (1)–(5) ((2) 3SAT 에서 STABLE 로 (3) 세 언어 사이의 환원 (4) **셋 다 NP 완전** (5) k 의 크기, (iii) k 를 정하면 𝖯), `three-coloring-is-np-complete`의 (1)–(6) ((1) 부품 (2) 색칠과 할당 (3) **환원, 3COL 은 NP 완전** (4) 𝖯 = 𝖭𝖯 (5) 두 가지 색은 𝖯 (6) χ(H_C) 는 3 이나 4), `directed-hamiltonian-cycle-problem`의 (1)–(6) ((1) 다음 꼭짓점 (2) 𝖭𝖯 (3) 부품을 지나는 법 (4) 덮개와 사이클 (5) **환원, DHC 는 NP 완전** (6) 𝖯 = 𝖭𝖯), `hamiltonian-cycle-problem`의 (1)–(5) ((1) 그래프와 D_G (2)(3) 사이클 옮기기와 되돌리기 (4) **환원, HC 는 NP 완전** (5) 𝖯 = 𝖭𝖯), `subset-sum-problem`의 (1)–(6) ((1) 부호 (2) 팔진 자리와 올림 (3) 수의 표의 합 (4) 부분집합과 할당 (5) **NP 완전** (6) 목표가 작으면 𝖯), `partition-and-knapsack-problems`의 (1)–(5) ((1)(2) SUBSETSUM 과 PARTITION 의 환원 (3) 배낭 (4) **셋 다 NP 완전** (5) 합이 작은 이등분).

6단원(공간 복잡도)에서 증명되어 번호로 인용하는 것: `space-complexity-classes`의 (1)–(6) ((1) ℓ 의 크기 (2) 입력을 고치지 않는 기계로 바꾸기 (3) 모임의 성질: (i) 상수배 (iii) 알파벳 (iv) 집합 연산 (v) PSPACE (4) 배치의 개수 (5) **시간과 공간** (6) 포함 관계), `iteration-in-bounded-space`의 (1)–(8) ((1) 잇는 규칙 (i)–(vi) (2) 부품 (3) 기계로 얻기: (iv) 𝖥𝖯 는 다항 공간 걸음 (4) 두 가지 걸음 (5) 되풀이 (6) **깊이가 유계인 재귀** (7) 계수기: (iii) 모든 단어 보기 (8) 따름: (i) PSPACE 에 대입 (iii) **𝖭𝖯, 𝖼𝗈𝖭𝖯 ⊆ 𝖯𝖲𝖯𝖠𝖢𝖤**), `multihead-programs`의 (1)–(6) ((1) 배치의 개수 \|Q\|(n + 2)^m (2) 잇기 (3) 묶음의 셈 (4) **𝖫 의 특징짓기** (5) **𝖭𝖫 의 특징짓기** (6) 𝖭𝖫 의 합집합과 교집합), `log-space-reduction`의 (1)–(7) ((2) f(x) 를 입력으로 하여 돌리기 (3) 𝖫 과 𝖭𝖫 (4) 합성 (5) 𝖥𝖯 에 든다 (6) 환원의 성질 (7) 처음의 예), `reachability-is-nl-complete`의 (1)–(6) ((1) 배치의 번호 (2) REACH ∈ 𝖭𝖫 (3)(4) **NL 완전** (5) **𝖭𝖫 ⊆ 𝖯** (6) 완전한 언어의 성질), `savitch-theorem`의 (1)–(4) ((1) 공간 구성 가능한 함수 (2) **NSPACE(s) ⊆ DSPACE(s²)** (3) **𝖯𝖲𝖯𝖠𝖢𝖤 = 𝖭𝖯𝖲𝖯𝖠𝖢𝖤** (4) 𝖭𝖫 ⊆ DSPACE(ℓ²)), `immerman-szelepcsenyi-theorem`의 (1)–(4) ((1) 세기 (2) 여집합 (3) **𝖭𝖫 = 𝖼𝗈𝖭𝖫** (4) REACH 의 여집합), `quantified-boolean-formula`의 (1)–(4) ((1) 부호의 문법 (2) 값의 성질: (i) 블록 (ii) 앞에 걸린 식 (iii) 부정 (3) 한 가지 한정 기호 (4) FSAT, TAUT 의 환원), `tqbf-is-pspace-complete`의 (1)–(7) ((1) TQBF ∈ 𝖯𝖲𝖯𝖠𝖢𝖤 (2)–(5) 환원 (6) **PSPACE 완전**, 여집합도 (7) 큰 물음).

7단원(위계 정리와 신탁)에서 증명되어 번호로 인용하는 것: `time-hierarchy-theorem`의 (1)–(4) ((1) E(l + T(l) + 1)² < S(l) 인 l 이 얼마든지 크게 있으면 D_S ∉ DTIME(T) (2) DTIME(n^c) ≠ 𝖯 (3) **𝖯 ≠ 𝖤𝖷𝖯** (4) 𝖯 ≠ 𝖭𝖯 이거나 𝖭𝖯 ≠ 𝖤𝖷𝖯), `space-hierarchy-theorem`의 (1)–(5) ((1) E(l + T(l) + 1) ≤ S(l) 인 l 이 얼마든지 크게 있으면 D^{sp}_S ∉ DSPACE(T) (2) 다항 공간에 들 조건 (3) DSPACE(n^c) ≠ 𝖯𝖲𝖯𝖠𝖢𝖤 (4) **𝖭𝖫 ≠ 𝖯𝖲𝖯𝖠𝖢𝖤** (5) 포함 관계의 사슬과 갈라지는 곳), `ladner-theorem`의 (1)–(7) ((1) 함수 H (2) 지수의 계산 (3) K ∈ 𝖭𝖯 (4) 지수의 두 가지 운명 (5) S 와 K (6) 더 쉬운 언어 (7) **래드너의 정리**), `oracle-turing-machine`의 (1)–(7) ((1) 걸음 (2) 묻는 단어의 길이와 개수 (3) **물은 단어에만 달려 있다** (4) 배치를 단어로 (5) 신탁 되풀이로 적기 (6) 𝖯^B 와 𝖭𝖯^B 의 성질 (i)–(vi) (7) 늘어놓기), `oracle-making-p-equal-np`의 (1)–(5) ((1) 물음을 계산으로 (2) 다항 공간의 신탁 (3) 어려운 신탁 (4) **PSPACE 완전인 B 에서 𝖯^B = 𝖭𝖯^B** (5) TQBF), `oracle-separating-p-from-np`의 (1)–(4) ((1) U_B ∈ 𝖭𝖯^B (2) 묻지 않은 단어 (3) 단계 구성 (4) **𝖯^B ≠ 𝖭𝖯^B 인 B**).

8단원(회로와 다항 위계)에서 증명되어 번호로 인용하는 것: `boolean-circuit`의 (1)–(6) ((1) 값을 정하는 식 (2) 크기 늘리기 (3) 이어 붙이기: (ii) 합성 (iii) 나란히 (iv) 입력 바꾸기 (4) **모든 함수: 크기 m(5·2^k − 4)** (5) 부호 (6) 회로의 값 구하기), `polynomial-size-circuits`의 (1)–(5) ((1) **다항 시간 관계의 회로 c_R** (2) 𝖯 의 언어 (3) 조언 (4) 다항 시간 환원 (5) 단항 언어와 결정할 수 없는 언어), `most-boolean-functions-need-large-circuits`의 (1)–(4) ((1) 회로의 개수 (2) 대부분의 함수 (3) 4ns > 2^n 인 함수 (4) 그런 언어), `polynomial-hierarchy`의 (1)–(10) ((1) 한정 기호의 성질 (2) 증명서의 범위 (3) 알파벳 (4) 낮은 단: Σ₁^p = 𝖭𝖯 (5) 여집합 (6) 포함 관계 (7) 집합 연산 (8) 환원 (9) 한정 기호 하나를 더하고 합치고 떼기 (10) **𝖯𝖧 ⊆ 𝖯𝖲𝖯𝖠𝖢𝖤**), `collapse-of-the-polynomial-hierarchy`의 (1)–(5) ((1) 한쪽 포함 (2) **무너짐** (3) 다른 말 (4) 𝖯 = 𝖭𝖯 ⇔ 𝖯𝖧 = 𝖯 (5) 𝖯𝖧 완전인 언어), `karp-lipton-theorem`의 (1)–(4) ((1) 한 언어로 확인하기 (2) SAT 의 조언 (3) **𝖭𝖯 ⊆ 𝖯/𝗉𝗈𝗅𝗒 이면 둘째 단으로 무너진다** (4) 뒤집어 말하기).

9단원(무작위 계산)에서 증명되어 번호로 인용하는 것: `randomized-polynomial-time`의 (1)–(6) ((1) 동전 단어의 길이 (2) 알파벳 (3) 여집합 (4) 환원 (5) 포함 관계 (6) 확률적 튜링 기계), `error-reduction-for-bpp`의 (1)–(6) ((1) 토막의 개수 (2) 다항 시간 (3) 한 번이라도 (4) 다수결 (5) **지수로 작은 오류** (6) 문턱을 바꾸어도 같다), `compositeness-is-in-rp`의 (1)–(5) ((1) 한 번의 판정 (2) 다항 시간 (3) **합성수 ∈ 𝖱𝖯** (4) 소수 ∈ 𝖼𝗈𝖱𝖯 (5) 둘 다 BPP), `adleman-theorem`의 (1)–(4) ((1) 합의 어림 (2) 모두 맞는 동전 단어 (3) **𝖡𝖯𝖯 ⊆ 𝖯/𝗉𝗈𝗅𝗒**({0, 1} 위에서) (4) 조언을 계산할 수 있으면), `bpp-in-polynomial-space`의 (1)–(4) ((1) 개수 세기 (2) 문턱과 견주기 (3) **𝖡𝖯𝖯 ⊆ 𝖯𝖲𝖯𝖠𝖢𝖤** (4) 𝖯/𝗉𝗈𝗅𝗒 와 견주기), `sipser-lautemann-theorem`의 (1)–(4) ((1) 덮는 보조정리 (2) 확률을 한정 기호로 (3) **𝖡𝖯𝖯 ⊆ Σ₂^p ∩ Π₂^p** (4) 𝖯 = 𝖭𝖯 이면 𝖡𝖯𝖯 = 𝖯).

## 다루지 않은 것과 조심할 것

- **다루지 않은 것**: 로그 인수까지 따지는 위계 정리, 선형 가속, 로그 공간 환원으로 정하는 P 완전 문제, 근사 알고리즘과 PCP 정리, 대화형 증명과 IP = PSPACE, 구체적으로 주어진 함수의 회로 크기의 아래 어림(상수 깊이의 회로 포함), 평균 복잡도와 암호, 비결정적 시간의 위계 정리, 튜링 환원의 일반론. 소수의 언어가 𝖯 에 속한다는 것도 증명하지 않았다(`compositeness-is-in-rp` 는 𝖼𝗈𝖱𝖯 까지).
- **증명서의 길이의 상한은 아무 함수나 되지 않는다.** "다항식으로 유계인 p 가 있어 |y| ≤ p(|x|)"로 𝖭𝖯 를 정의하면 p 를 계산할 수 없을 때 거짓이 된다. C n^d + C 를 쓰거나, R(x, y) 가 그 길이를 저절로 뜻할 때만 `class-np` (2)의 (iii)을 쓴다.
- **공간을 세는 법이 둘이다.** `space-complexity-classes` 는 작업 테이프만 센다. `space-hierarchy-theorem` 의 "M_w 가 x 를 s칸 안에 수용한다"는 테이프가 하나라 **입력이 놓인 칸도 센다**. 그래서 그 (1)의 식에 l 이 들고, 로그 공간끼리의 위계는 말하지 않는다.
- NSPACE 의 기계는 멈추지 않는 갈래를 가져도 된다. NTIME 의 기계는 길이 T(|x|) 인 모든 선택 단어에서 멈춘다.
- ≤_p 에서 공집합과 전체는 따로 본다(`polynomial-time-reduction` (5)). 완전성을 옮길 때 K ≠ B^\* 를 확인한다.
- `savitch-theorem` (2)는 s 가 공간 구성 가능일 때만이다.
- 𝖯/𝗉𝗈𝗅𝗒 는 {0, 1} 위의 언어만이다. 다른 알파벳은 블록 부호 φ 로 옮긴다. "𝖭𝖯 ⊆ 𝖯/𝗉𝗈𝗅𝗒"는 {0, 1} 위의 𝖭𝖯 언어에 대한 말이다.
- 𝖯/𝗉𝗈𝗅𝗒 에는 결정할 수 없는 언어가 있다(`polynomial-size-circuits` (5)). 그래서 𝖯/𝗉𝗈𝗅𝗒 ⊆ 𝖤𝖷𝖯 따위를 쓰지 않는다.
- Σ_k-검증기의 증명서는 길이가 **정확히** C n^d + C 이고, 𝖭𝖯 의 검증기는 **이하**이다. 둘은 `polynomial-hierarchy` (4)가 잇는다.
- SUBSETSUM 의 목록은 **첫 항이 목표 t** 이다. KNAPSACK 은 nums(W, V, w₁, v₁, …)의 순서이다.
- VC 는 k개 **이하**인 덮개, STABLE 과 CLIQUE 는 k개짜리가 있는지를 묻는다.
- 신탁의 두 정리는 "𝖯 와 𝖭𝖯 를 가를 수 없다"는 정리가 아니다. 그 뜻풀이는 진술 밖에서만 한다.

## 책마다 다른 것

- 많은 책은 테이프의 양쪽이 끝없고 머리가 제자리에 머물지 못한다. 여기서는 왼쪽 끝 ▶ 이 있고 머물 수 있다.
- DTIME(T) 를 상수배 없이 정하거나 O(T) 로 정하는 책이 있다. 여기서는 C·T(n) + C 이다. EXP 를 2^{n^d} 의 상수배로 적는 책과는 같은 모임이다.
- 비결정적 기계를 전이 관계로 정하는 책이 많다. 여기서는 전이함수 둘과 선택 단어이다.
- CNF 를 절의 집합, 절을 리터럴의 집합으로 두거나 3SAT 을 "절의 길이가 3 이하"로 두는 책이 있다.
- 회로를 비순환 유향그래프로 정하고 입력까지 크기에 넣는 책이 있다. 여기서는 게이트의 목록이고 입력은 세지 않는다.
- BPP 의 문턱을 3/4 로, RP 를 2/3 으로 두는 책이 있다. `error-reduction-for-bpp` (6)에 의해 같은 모임이다.
- 출처의 형식 증명들은 부호화와 기계 모형이 이 사이트와 다르다. 위치는 `sources.md` 를 본다.
