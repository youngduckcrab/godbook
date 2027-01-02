# 오토마타와 형식언어 (`automata-and-formal-languages`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`. 기호열·X^*·앞부분·무게는 `mathematical-logic-intro.md`, 유한열의 부호·원시 재귀 관계·결정가능 집합은 `computability-and-incompleteness.md`, 환원과 정지 집합은 그 파일과 `computability-2.md`, 모노이드는 `category-theory-intro.md` 에 있다.

## 강의 전체에서 지킨 것

- 8단원 61항목(정의 11, 보조정리 3, 명제 1, 정리 46). 분야는 `computer-science` 58개, 생성함수를 다루는 셋(`generating-function-of-a-regular-language`, `counting-words-of-regular-languages`, `counting-balanced-words`)은 `combinatorics`. **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택 포함)를 쓰지 않았다.** 무언가를 골라야 하면 가장 작은 수나 가장 짧은 단어를 잡는다.
- **단어는 수리논리 입문의 기호열이다.** 알파벳 Σ 는 유한집합이고 **공집합도 허락한다**(그때 Σ^* = {ε}). 상태, 변수, 생성규칙, 스택 기호, 전이의 집합도 모두 유한집합이다.
- **빈 경우**: 결정적 오토마톤은 처음 상태가 있으므로 상태가 1개 이상이다. 비결정적 오토마톤은 **Q = ∅ 를 허락한다**. 푸시다운 오토마톤과 계수기 기계는 처음 상태가 있다. 계수기는 1개 이상이다.
- **"계산할 수 있다"는 재귀 함수로 말한다.** 튜링 기계를 정의하지 않는다. 1–7단원의 판정은 "길이가 얼마보다 작은 단어만 보면 된다" 같은 유한한 정리로 진술하고, 결정가능 집합이라는 말은 8단원에서만 쓴다.
- **촘스키 정규형은 L − {ε} 를 만든다.** S → ε 를 예외로 허락하는 규칙은 두지 않는다. 그래서 정규형 문법의 언어에는 ε 이 없다.
- 오토마톤은 그림 대신 **전이표**(상태가 행, 글자가 열)로 적는다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 단어의 길이, 글자가 나오는 횟수 | $\lvert w \rvert$, $\lvert w \rvert_a$, $w^n$ | `formal-language`. a₁a₂⋯a_n 은 단어 ⟨a₁, …, a_n⟩ 이고 길이 1 인 단어 ⟨a⟩ 도 a 로 쓴다. w⁰ = ε. 집합의 막대 \|A\|, 해밍 무게와 다르다 |
| 이어 붙이기, 거듭제곱, 별 | $LM$, $L^n$, $L^{\star}$, $L^{+}$ | 같은 항목. **언어의 별은 `L^{\star}`, 집합 X 위의 기호열 전체는 `X^*`** 이다. L^* 라고 쓰면 L 의 원소를 기호로 하는 기호열 전체가 된다. L⁰ = {ε}(L = ∅ 이어도), L^+ 는 n ≥ 1 인 L^n 의 합집합 |
| 여러 언어의 이어 붙이기 | $K_1 \cdots K_k$ | `splitting-a-derivation`. k = 0 이면 {ε}. 5단원부터 쓴다 |
| 결정적 유한 오토마톤 | $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$ | `deterministic-finite-automaton`. F 는 끝 상태의 집합이고 체가 아니다 |
| 단어를 읽은 뒤의 상태, 언어 | $\hat{\delta}(q, w)$, $L(\mathcal{A})$ | 같은 항목. 왼쪽부터 읽는다 |
| 이진 표기로 읽은 값 | $\operatorname{val}(w)$ | `examples-of-finite-automata` (3). val(ε) = 0, 앞에 0 이 와도 된다. 자유곱의 교대 곱 val(w), 멱급수의 값 val_x(f) 와 다르다 |
| 비결정적 유한 오토마톤 | $\mathcal{N} = (Q, \Sigma, E, I, F)$, $R_w$ | `nondeterministic-finite-automaton`. E ⊆ Q × Σ × Q 는 전이, **I 는 처음 상태의 집합**. R_w ⊆ Q × Q 는 w 를 읽는 달림이 있는 (p, q) 전체 |
| ε-이동이 있는 오토마톤 | $\mathcal{M} = (Q, \Sigma, E, D, I, F)$, $S_w$, $p \rightsquigarrow q$ | `epsilon-transitions`. D ⊆ Q × Q 는 ε-이동, S_w 는 w 를 읽는 달림이 있는 쌍 전체, p ⇝ q 는 (p, q) ∈ S_ε. **R_w 와 달리 S_ε 은 p = q 가 아니어도 된다** |
| 뒤집은 단어, 뒤집은 언어 | $\operatorname{rev}(w)$, $\operatorname{rev}(L)$ | `reversal-and-homomorphisms-of-regular-languages` |
| 단어의 준동형 | $h : \Sigma^* \to \Gamma^*$, $h(L)$, $h^{-1}(M)$ | 같은 항목. 모노이드 준동형. h(a) = ε 인 글자가 있어도 된다 |
| 정규표현식 전체, 두 기호 | $\operatorname{Rex}(\Sigma)$, $\mathbf{0}$, $\mathbf{1}$, $L(\alpha)$ | `regular-expression`. **𝟎 은 언어 ∅, 𝟏 은 언어 {ε} 를 나타내는 식**이고 글자 0, 1 이 아니다. 식은 기호열이고 α^⋆ 의 별은 기호이다. 산술함수 𝟏(해석적 정수론)과 다르다 |
| 중간에 지나는 상태를 제한한 언어 | $K^{k}_{ij}$ | `kleenes-theorem` (3). **위의 k 는 거듭제곱이 아니라 번호**이다. 중간 상태만 k 이하이고 i, j 는 k 보다 커도 된다 |
| 왼쪽 몫, 식에서 글자 지우기 | $u^{-1}L$, $D_a\alpha$ | `left-quotient-of-a-language`. **(uv)⁻¹L = v⁻¹(u⁻¹L)**. u⁻¹ 는 역원이 아니고, 역상 h⁻¹(M) 과도 다르다. D_aα 는 정규표현식이고 L(D_aα) = a⁻¹L(α) |
| 언어가 정하는 동치, 왼쪽 몫 전체 | $u \equiv_L v$, $\mathcal{Q}_L$ | `nerode-equivalence`. u⁻¹L = v⁻¹L. **오른쪽에 이어 붙인 것만** 본다 |
| 왼쪽 몫 오토마톤 | $\mathcal{A}_L$, $\delta_L$, $F_L$ | `myhill-nerode-theorem` (2). 𝒬_L 이 유한할 때만. 처음 상태는 L |
| 상태의 언어 | $L_q$ | `minimal-automaton`. L_{q₀} = L(𝒜). 문법의 L_A(G), 아래의 L₁, L_k 와 첨자로 구별한다 |
| 길이 k 이하로 구별되지 않는 상태 | $p \sim_k q$ | `distinguishing-states`. **상태** 사이의 관계 |
| 구문 합동, 구문 모노이드, 구문 준동형 | $u \sim_L v$, $\operatorname{Syn}(L)$, $h_L$ | `syntactic-monoid`. **양쪽에 이어 붙인 것**을 본다. u ∼_L v 이면 u ≡_L v 이고 거꾸로는 아니다 |
| 전이 모노이드 | $\delta_w$, $T(\mathcal{A})$, $f \cdot g$ | `transition-monoid`. **f · g = g ∘ f** 라서 δ_u · δ_v = δ_{uv} 이다. 합성의 순서와 반대이다 |
| 오토마톤의 행렬, 단어의 개수의 생성함수 | $N$, $a_m$, $A = PQ^{-1}$ | `generating-function-of-a-regular-language`. N_{i,j} 는 i 에서 j 로 가는 글자의 개수. **여기의 P, Q 는 다항식**이고 상태의 집합이 아니다 |
| 문맥자유문법 | $G = (V, \Sigma, P, S)$, $A \to \gamma$ | `context-free-grammar`. V ∩ Σ = ∅. 생성규칙은 순서쌍 (A, γ) |
| 유도 | $x \Rightarrow_G y$, $\Rightarrow^{n}$, $\Rightarrow^{*}$ | 같은 항목. n 은 걸음의 수. **조건문의 ⇒ 와 같은 기호이고 기호열 사이에 놓인다** |
| 기호열이 만드는 언어 | $L_\alpha(G)$, $L(G)$ | 같은 항목. α ∈ (V ∪ Σ)^*. L(G) = L_S(G) |
| 규칙을 적은 맨 왼쪽 유도 | $x \Rightarrow_{r} y$, $x \Rightarrow_{\rho} y$ | `derivations-and-derivation-trees`. r 은 생성규칙, ρ 는 생성규칙의 열. 첨자가 문법 G 이면 보통의 유도이다 |
| 나무 기호 | $\bar{a} = (0, a)$, $\bar{r} = (1, r)$, $Y$, $\mathcal{D}_G$ | `derivation-tree`. **유도 나무는 Y 위의 기호열** r̄t₁⋯t_k 이고 그래프가 아니다. 켤레복소수와 다르다 |
| 수확, 크기, 높이, 규칙열 | $\operatorname{yd}(t)$, $\operatorname{sz}(t)$, $\operatorname{ht}(t)$, $\operatorname{rl}(t)$ | 같은 항목, rl 은 `derivations-and-derivation-trees`. sz 는 규칙 기호의 자리의 수 = 유도의 길이. 규칙 하나로 된 나무의 높이는 1 |
| 단어의 높이, 올바른 괄호열 | $H(w)$, $D$, $D_{=}$ | `balanced-words-and-equal-counts`. H(w) = \|w\|_a − \|w\|_b 는 음수일 수 있다. D 는 올바른 괄호열, D₌ 는 H(w) = 0 인 단어 전체. G_D, G₌ 는 그 문법 |
| 대입한 언어 | $s(w)$, $s(L)$, $K_a$ | `operations-on-context-free-languages`. 글자 a 에 언어 K_a 를 대입한다 |
| 올바른 괄호열의 개수 | $d_n$ | `counting-balanced-words`. **길이가 n** 인 것의 개수. d_{2m} 이 m번째 카탈란 수 |
| 지워지는 변수 | $N$, $N_j$ | `removing-empty-rules`. ε ∈ L_A(G) 인 변수 A 전체. 푸시다운의 N(𝒫), 오토마톤의 행렬 N 과 다르다 |
| 단위 규칙을 따라가기 | $A \rightsquigarrow B$ | `removing-unit-rules`. **변수** 사이의 관계. ε-이동의 p ⇝ q 와 같은 글자이고 놓인 것으로 구별한다. 둘 다 0걸음을 허락한다 |
| 정규형을 만들 때의 새 변수 | $T_a$, $Z_{r,i}$, $\hat{X}$, $G_1, G_2, G_3$ | `chomsky-normal-form`. X̂ 는 변수이면 X, 글자 a 이면 T_a |
| 상태를 적은 변수 | $[p, A, q]$, $G_{\mathcal{A}}$ | `intersection-with-a-regular-language`. **G_𝒜 는 `right-linear-grammars` (2)에도 있고 다른 문법이다**(그것은 변수가 상태인 오른쪽 선형 문법) |
| 푸시다운 오토마톤, 배치 | $\mathcal{P} = (Q, \Sigma, \Gamma, E, q_0, Z_0, F)$, $(q, w, \gamma)$ | `pushdown-automaton`. γ 는 스택이고 **첫 기호가 맨 위**. Z₀ 는 처음 스택 기호, Z 는 스택 기호 |
| 푸시다운의 걸음, 두 언어 | $C \to_{\mathcal{P}}^{n} D$, $N(\mathcal{P})$, $L(\mathcal{P})$ | 같은 항목. N 은 빈 스택으로, L 은 끝 상태로 받아들이는 언어. **같은 기계의 둘이 같다는 말은 아니다**. 화살표 → 는 생성규칙에도 쓴다 |
| 기계와 문법 바꾸기 | $\mathcal{P}_G$, $G_{\mathcal{P}}$, $[p, Z, q]$ | `grammars-to-pushdown-automata`, `pushdown-automata-to-grammars` |
| CYK 표의 칸 | $T(i, l)$ | `cyk-algorithm`. i번째 글자부터 **길이 l** 인 부분단어(끝 자리가 아니다)를 만드는 변수 전체 |
| 글자가 m 개인 표준 알파벳 | $\mathsf{A}_m$, $\mathsf{B}_m$ | 오토마톤은 𝖠_m = {0, …, m − 1}(`decision-problems-for-regular-languages`), **문법은 𝖡_m = {0, 2, …, 2m − 2}**(`decision-problems-for-context-free-grammars`). 문법에서는 짝수가 글자, 홀수가 변수이고 시작 변수는 1 |
| 부호에 관한 관계 | $\operatorname{WdC}(m, u)$, $\operatorname{DfaC}(d)$, $\operatorname{Acc}(d, u)$, $\operatorname{CfgC}(g)$, $\operatorname{Gen}(g, u)$ | 같은 두 항목. 차례로 단어의 부호(𝖠_m), 오토마톤의 부호, 받아들인다, 문법의 부호, 만든다. 모두 원시 재귀 관계 |
| 부호가 정하는 언어 | $L(d)$, $\mathcal{A}_d$, $L(g)$, $G_g$ | 같은 두 항목. **글자의 개수는 부호의 첫 성분 (d)₁, (g)₁** |
| 이름을 수로 바꾸기 | $\kappa$, $\varphi$, $\nu$ | κ 는 글자, φ 는 변수(φ(S) = 1), ν(α) 는 둘을 함께 쓴 것. (κ, φ) 가 문법의 **번호 붙이기**. 오토마톤에는 κ 만 쓴다 |
| 계수기 기계 | $\mathcal{N} = (Q, q_0, h, I)$, $W_r$, $x^{+i}$, $x^{-i}$, $\vec{0}_m$ | `counter-machine`. h 는 멈춤 상태, **I 는 명령표**(함수). W_r 는 길이 r 인 수의 열 전체. x^{−i} 는 x(i) ≥ 1 일 때만 |
| 명령 | $\operatorname{inc}(i, p)$, $\operatorname{dec}(i, p, p')$ | 같은 항목. dec 는 x(i) ≥ 1 이면 빼고 p 로, 0 이면 그대로 p′ 으로. **p ≠ p′** 이 정의에 들어 있다 |
| 계수기 기계의 걸음, 결과 부분함수 | $c \to_{\mathcal{N}}^{n} d$, $\Phi_{\mathcal{N}}$ | 같은 항목. Φ_𝒩 은 W_r 에서 W_r 로의 부분함수. 배치는 (q, x) |
| 계수기 r 개로 되는 부분함수 | $\mathrm{CM}_r$, $F^{\sigma}$, $G \circ F$ | `building-counter-machines`. F^σ 는 계수기를 단사 σ 로 옮긴 것(지수가 아니다). G ∘ F 는 F 를 먼저 한다. 색칠 가군 CM(D)(매듭)와 다르다 |
| 되풀이와 부품 | $\operatorname{Lp}_i(F)$, $\operatorname{Id}_r$, $\operatorname{Up}_i$, $\operatorname{Dn}_i$, $\operatorname{Mv}_{i,J}$, $\operatorname{Cp}_{i,j,t}$ | 같은 항목 (4)–(7). Lp_i(F) 는 i번째 계수기가 0 이 될 때까지 "1 빼고 F". Mv 는 i 를 J 의 자리마다 더하고 i 를 비운다. Cp 는 t 가 0 일 때 i 를 j 에 더하고 i 를 되살린다 |
| 배치를 적은 단어 | $\operatorname{enc}(q, x)$, $\#$, $c \dashrightarrow d$ | `computation-history-grammars`. enc = q a₁^{x(1)}⋯a_r^{x(r)}. c ⇢ d 는 걸음이거나 **c = d 가 멈춤 배치**인 것. 그래서 c 마다 d 가 정확히 하나 |
| 계산 기록의 언어 | $P$, $P'$, $L_1 = P^{+}$, $L_2(x)$, $E_h$ | 같은 항목. **여기의 P 는 언어**이고 생성규칙은 P₀ 로 쓴다. 배치를 하나 걸러 뒤집어 적는다 |
| 끼운 언어 | $\operatorname{Nest}_{a,\rho}(K)$ | 같은 항목. a^i w a^j, (i, j) ∈ ρ. 이 연산이 문맥자유언어를 문맥자유언어로 보내는 ρ 가 **끼울 수 있는 관계** |
| 기록의 꼴, 어긋난 쌍 | $C$, $D = C\{\#\}\operatorname{rev}(C)\{\#\}$, $B$, $B'$ | `complements-of-computation-histories`. 이 D 는 올바른 괄호열이 아니다. 여집합의 진술은 **x + 1** 에서 한다 |
| 결정할 수 없는 문제의 집합 | $\mathrm{INT}$, $\mathrm{ALL}$, $\mathrm{EQ}$, $\mathrm{INC}$ | `intersection-problem-is-undecidable`, `universality-and-equivalence-problems-are-undecidable`. 교집합이 비지 않음, 전체, 같음, 포함. ALL 은 부호의 집합이고 나머지는 짝 pair(g, g′) 의 집합이며 (g)₁ = (g′)₁ 을 요구한다 |

**항목 안에서만 쓰는 이름**: P(앞부분의 집합, `finite-languages-are-regular`), 𝒟, ℱ(`subset-construction`), ℛ(정규언어 전체, `kleenes-theorem`), L_k(끝에서 k번째 글자가 a, `exponential-number-of-states`), b_m, c_m(`counting-words-of-regular-languages`), M₁, M₂(`context-free-languages-and-boolean-operations`), 𝒫₁, 𝒫₂, Z′, d(`empty-stack-and-accepting-states`), ▷(`building-counter-machines` 의 사슬), least(`universality-and-equivalence-problems-are-undecidable` (4). 최소화 μ 와 섞이지 않게 붙인 이름).

## 용어

- **단어**, **글자**, **부분단어**(이어져 있는 조각), **끝부분**, **품는다**는 `formal-language`. 앞부분은 수리논리 입문의 것이다. 부분단어는 띄엄띄엄 고른 부분열이 아니다.
- **정규언어**는 결정적 오토마톤으로 정의한다(`deterministic-finite-automaton`). 비결정적 오토마톤, 정규표현식, 유한 모노이드, 오른쪽 선형 문법과 같다는 것은 각각 정리이다.
- **받아들인다와 알아본다**: 단어를 받아들이는 것은 기계이고(그 기계가 언어를 받아들인다고도 한다), 언어를 **알아보는** 것은 모노이드 준동형과 모노이드이다(`recognition-by-a-finite-monoid`: L = h⁻¹(P)). 문법은 언어를 **만들고**, 정규표현식은 언어를 **나타낸다**. 단원 글과 메모에는 기계가 언어를 "알아본다"는 말도 나온다. 진술에서는 구별한다.
- **구별한다와 구별된다**: **단어 z 가 두 단어를 L 에 관하여 구별한다**(`nerode-equivalence`)와 **두 상태가 구별된다**(`minimal-automaton`: L_p ≠ L_q).
- **달림**은 셋이다. 결정적인 것은 단어와 시작 상태마다 하나, 비결정적인 것은 없거나 여럿일 수 있고, ε-이동이 있는 것은 읽는 단어의 열까지 함께 적는다. ε-이동이 있으면 걸음의 수와 단어의 길이가 다르다.
- **도달 가능한 상태**는 처음 상태에서 어떤 단어로 이르는 상태이다. 결정적 오토마톤에만 정했다.
- **최소 오토마톤**은 같은 언어의 결정적 오토마톤 가운데 상태의 수가 가장 적은 것이다. 비결정적 오토마톤은 견주지 않는다. **오토마톤의 사상**은 끝 상태인지를 양쪽으로 지킨다.
- **유도**(`context-free-grammar`)는 기호열의 열이고, **맨 왼쪽 유도**, **유도 나무**, **뿌리 변수**, **자식 나무**, **부분나무**와 구별한다. 자식 나무는 변수의 자리에만 있고 글자는 자식 나무가 아니다.
- **모호하다**는 문법의 성질이다. **모든 변수에서 모호하지 않다**는 시작 변수에서만 보는 "모호하지 않다"보다 강하다. 언어가 본질적으로 모호하다는 말은 정의하지 않았다.
- **빈 규칙**은 A → ε, **단위 규칙**은 오른쪽이 **변수** 하나인 규칙이다(A → a 는 단위 규칙이 아니다).
- **오른쪽 선형 문법**의 규칙은 A → aB 와 A → ε 뿐이다. A → a 나 A → B 를 허락하는 책이 있다.
- **배치는 둘이다**: 푸시다운의 (상태, 아직 읽지 않은 단어, 스택)과 계수기 기계의 (상태, 계수기의 값의 열). **멈춤 배치**는 뒤의 것에만 있다.
- **품는다는 둘이다**: 단어가 부분단어를 품는 것과, 계수기 기계 𝒩 이 (φ, σ)로 𝒩₁ 을 품는 것(`building-counter-machines`).
- **깨끗하게 계산한다**(`counter-machine`): 입력을 남기고 k + 1번째 계수기에 값을, 나머지에 0 을 두고 멈추며, 정의되지 않으면 멈추지 않는다. 계수기가 k + 1개 이상이어야 한다.
- **유리함수**(`generating-function-of-a-regular-language` (3))는 형식적 멱급수 A 에 대해 QA = P, Q ≠ 0 인 다항식 P, Q 가 있다는 말이다. 실수나 복소수의 함수가 아니다.
- **결정할 수 없다**는 해당하는 수의 집합이 결정가능 집합이 아니라는 뜻이다.

## 다른 강의와 겹치는 이름과 기호

- **rev**: 마르코프 연쇄의 rev_n 과 랜덤워크의 rev(경로를 거꾸로 읽기), 매듭 이론의 rev(β)(땋임의 생성원을 거꾸로 곱하기)와 다르다. 그뢰브너 기저의 첨자 rev 는 단항식 순서이다.
- **높이**: ht(t)(유도 나무)는 근의 높이 ht(β)(리 대수와 근계)와 같은 기호이다. H(w)(단어의 높이)는 유리수·점의 높이 H(타원곡선), 정지 관계 H 와 다르다. 가환대수 입문(`commutative-algebra-intro.md`)의 ht P 는 소 아이디얼의 높이이다.
- **𝒬**: 𝒬_L 은 L 의 왼쪽 몫 전체이다. 조합론과 이산 확률의 𝒬_n, 쌍곡기하의 𝒬 는 각각 그 항목 안의 이름이다.
- **sz**: 정보이론의 sz_n(λ)(집합의 가장 작은 크기)와 다르다.
- **단어, 낱말, 글자**: 부호 이론의 단어는 Fⁿ 의 원소, 대칭군의 표현론의 단어는 자연수의 유한 열, 자유군의 **낱말**은 S^± 위의 기호열이고 그 **글자**는 S^± 의 원소이다. 모두 유한 열이라는 점은 같다. 반사군과 콕세터 군의 **낱말**은 생성원의 번호의 열이고, 그 강의의 **부분낱말**은 띄엄띄엄 골라도 되어 여기의 부분단어와 다르다.
- **언어**: 수리논리의 1차 언어 L 은 기호의 집합이다. **Σ** 는 수리논리에서 순서쌍의 집합 ℤ × ℤ 이고 여기서는 유한 알파벳이다. **문법의 변수**는 1차 논리의 변수, 확률변수와 다르다.
- **상태, 도달 가능**: 마르코프 연쇄의 상태, 매듭 다이어그램의 상태와 다르다. 마르코프 연쇄의 "갈 수 있다"(`accessible-states`)의 별칭에도 "도달 가능"이 있다.
- **유도**: 유도 부분그래프, 유도하는 준동형, 유도 표현의 유도(induced)가 아니라 derivation 이다. 리 대수의 derivation 은 "미분"이라 한다.
- **나무, 뿌리**: 그래프의 나무(`combinatorics-and-graphs.md`)가 아니다. 항상 "유도 나무", "뿌리 변수"로 쓴다.
- **마이힐**: 마이힐–네로드 정리는 계산 가능성의 마이힐 동형 정리(이 사이트에 없다)와 다른 정리이다. **클리니 정리**는 클리니 표준형 정리, 클리니의 고정점 정리와 같은 사람의 다른 정리이다.
- **기록**: 클리니의 T 관계의 "기록"은 수이고, 여기의 계산 기록은 배치를 #로 이어 적은 단어이다.
- **▷**: 게임이론의 선호 ▷ 과 다르다. **≡_L** 은 다대일 동치 ≡_m, 모형론의 ≡_n 과 다르다. **𝖡_m**, **𝖠_m** 은 민코프스키 한계 𝖡_K, 투표의 열 𝖡_{p,q}, 아크사인 법칙의 𝖠(x) 와 다르다.
- **이 강의 안에서 두 뜻인 글자**: I(처음 상태의 집합 / 명령표), N(지워지는 변수 / 빈 스택의 언어 N(𝒫) / 오토마톤의 행렬), 𝒩(비결정적 오토마톤 / 계수기 기계), D(ε-이동 / 올바른 괄호열 / 기록의 꼴), P(생성규칙 / 알아보는 부분집합 / 다항식 / 계산 기록의 언어), Q(상태 / 다항식), T(전이 모노이드 / 새 변수 T_a / CYK 표), h(준동형 / 멈춤 상태 / 나무의 높이), H(단어의 높이 / 정규형 문법의 이름), C, D(푸시다운의 배치), E(전이 / 예의 문법의 변수), G_𝒜(위 표). 항목의 첫머리에서 어느 것인지 정한다.
- **볼록다포체와 격자점 세기**(`convex-polytopes-and-lattice-points.md`)와 겹치는 것: **구별하는 무게**(`regular-triangulation-of-a-polytope`)는 극점마다 매긴 수의 성질이고, 두 상태를 구별한다는 말과 다르다.
- 양자 정보와 양자 계산 입문(`quantum-information-intro.md`)과 겹치는 것: 그 강의의 상태벡터와 밀도작용소는 오토마톤의 상태와 다르다. 그 강의는 "상태"를 혼자 쓰지 않는다.
- 계산 복잡도 입문(`computational-complexity-intro.md`)과 겹치는 것: 튜링 기계(`turing-machine`)와 다항 시간·공간 복잡도는 그 강의에 있다. 그 강의의 **배치**, **걸음**은 튜링 기계의 것이고, **계산표**(`computation-tableau`)는 계산 기록과 다르다. CNF 는 논리곱 표준형이고 촘스키 정규형이 아니다. ⇝_x 는 배치 사이의 관계이고 ε-이동의 ⇝ 와 다르다. 정규언어가 모두 𝖯 에 속한다는 것은 `basic-polynomial-time-functions` (6)이다. val 은 이 강의의 것을 그대로 쓴다.
- 수리통계학 입문(`mathematical-statistics-intro.md`)과 겹치는 것: 자연모수 집합 𝒩(h, T)(`exponential-family`)는 ℝᵏ 의 부분집합이고 오토마톤이나 계수기 기계 𝒩 이 아니다.
- 람다 계산과 유형론 입문(`lambda-calculus-and-types-intro.md`)과 겹치는 것: **베타 정규형**(`beta-normal-form`)은 촘스키 정규형과 관계없다. "파스의 법칙"은 퍼스의 법칙(`classical-principles-over-intuitionistic-logic`)의 별칭이고 파스 트리의 파스가 아니다.
- 알고리즘 입문(`algorithms-intro.md`)과 겹치는 것: δ(s, v)는 최단 걸음의 무게이고 전이 함수가 아니다. ht(T)는 이진 나무의 높이(빈 나무는 −1)이다.

## 증명되어 번호로 인용하는 것

오토마타와 형식언어 1단원(단어와 유한 오토마톤)에서 증명되어 번호로 인용하는 것: `formal-language`의 (1)–(6) ((1) 거듭제곱과 별의 원소 (2)(i)–(iii) 글자와 길이, 길이 n 인 단어는 |Σ|ⁿ개 (3) ε 이 아닌 첫 조각 떼기 (4) 별은 닫힌 가장 작은 언어 (5)(i)–(iv) 이어 붙인 것의 길이와 지수 (6) ∅ 와 {ε}), `laws-of-language-operations`의 (1)–(8) ((1) 결합 (2) 분배, 언어들의 아무 집합 (3) 교집합은 포함만 (4) 지수 (5) 별을 풀기 (6) (LM)^⋆L = L(ML)^⋆ (7) 합집합의 별 (8) 포함), `deterministic-finite-automaton`의 (1)–(8) ((1) 이어 읽기 (2) 첫 글자부터 (3) 달림 (4) 이름 바꾸기, 상태를 {1, …, n} 으로 (5) **상태의 뜻**: s(wa) = δ(s(w), a) 이면 δ̂(q₀, w) = s(w) (6) 끝 상태 (7) 상태를 줄이기 (8) 알파벳을 늘려도 정규언어), `examples-of-finite-automata`의 (1)–(4) ((1) 개수가 k 의 배수 (2) aba (3) 이진 표기 (4) bb 를 품지 않는 단어), `boolean-operations-on-regular-languages`의 (1)–(3) ((1) 여집합 (2) 곱 오토마톤 (3) **닫힘**, 유한 개의 합집합과 교집합), `finite-languages-are-regular`의 (1)·(2) ((1) 유한 언어 (2) 유한 개를 더하거나 빼기), `short-words-decide-regular-languages`의 (1)–(3) ((1) 길이 < n 으로 도달 (2)(i)(ii) 비었는가, 전체인가 (3)(i)(ii) 포함, 같음은 길이 < nm).

오토마타와 형식언어 2단원(비결정성과 정규표현식)에서 증명되어 번호로 인용하는 것: `nondeterministic-finite-automaton`의 (1)–(4) ((1)(i)–(iii) R_ε, R_a, R_{uv} (2) 결정적인 것은 특별한 경우 (3) 이름 바꾸기, 두 상태 집합을 떼어 놓기 (4) 끝의 경우), `subset-construction`의 (1)–(3) ((1) δ̂(T, w) (2) 상태 2ⁿ개 (3) **정규언어 ⇔ 비결정적 오토마톤**), `epsilon-transitions`의 (1)–(3) ((1)(i)–(iii) S_w (2) 제거 (3) 정규언어), `concatenation-and-star-of-regular-languages`의 (1)–(3) ((1) 이어 붙이기의 기계 (2) L^+ 의 기계 (3) **닫힘** LM, Lⁿ, L^+, L^⋆), `reversal-and-homomorphisms-of-regular-languages`의 (1)–(4) ((1) rev(uv) = rev(v)rev(u) (2) 뒤집기 (3) 준동형의 역상, 상태의 수가 그대로 (4) 준동형의 상), `regular-expression`의 (1)–(4) ((1) 귀납법 (2) 유일한 읽기 (3) 재귀 (4) 유한 합과 유한 언어), `kleenes-theorem`의 (1)–(3) ((1) **클리니 정리** (2) 정규언어 전체는 닫힌 가장 작은 모음 (3) K^k_{ij} 의 점화식), `left-quotient-of-a-language`의 (1)–(5) ((1) 단어를 떼기 (2)(i)–(iv) 글자를 떼는 규칙 (3) 첫 글자로 나누기 (4) D_aα (5) 정규언어의 왼쪽 몫은 유한 개), `ardens-lemma`의 (1)–(3) (X = KX ∪ M. (1) 가장 작은 해 K^⋆M (2) ε ∉ K 이면 유일 (3) ε ∈ K 이면 해는 K^⋆N, M ⊆ N).

오토마타와 형식언어 3단원(정규언어의 한계와 최소 오토마톤)에서 증명되어 번호로 인용하는 것: `pumping-lemma-for-regular-languages`의 (1)–(3) ((1)(i)–(iii) 상태의 수 n 으로 (2) **펌핑 보조정리**와 그 부정 (3) 무한 ⇔ n ≤ |w| < 2n 인 단어), `languages-that-are-not-regular`의 (1)–(6) ((1) aⁿbⁿ 은 들고 m ≠ n 이면 a^mbⁿ 은 들지 않는 언어 (2)(i)(ii) aⁿbⁿ, 개수가 같은 단어 (3) a^{n²} (4) 회문 (5) 펌핑 조건은 충분하지 않다 (6) 무한 합집합), `nerode-equivalence`의 (1)–(4) ((1) 오른쪽에 이어 붙이기 (2) L 은 동치류의 합집합 (3) 동치류와 왼쪽 몫의 전단사 (4) 같은 상태이면 동치), `myhill-nerode-theorem`의 (1)–(4) ((1) 상태의 하한 |𝒬_L| (2) 왼쪽 몫 오토마톤 (3) **정규 ⇔ 𝒬_L 이 유한** (4)(i)(ii) 둘씩 구별되는 단어), `minimal-automaton`의 (1)–(4) ((1) 사상의 성질 (2) 𝒜_L 로 가는 사상 (3)(i)–(iii) 최소일 조건 (4) **유일성**), `distinguishing-states`의 (1)–(4) ((1) 한 글자씩 늘리기 (2) 멈추면 끝 (3) n ≥ 2 이면 길이 n − 2 로 충분 (4) 두 오토마톤은 n + m − 2), `exponential-number-of-states`의 (1)–(3) ((1) 비결정적 k + 1개 (2) 결정적 2^k개 (3) 하한 2^k).

오토마타와 형식언어 4단원(모노이드와 생성함수)에서 증명되어 번호로 인용하는 것: `recognition-by-a-finite-monoid`의 (1)–(3) ((1) 값이 같으면 답이 같다 (2) 유한 모노이드이면 정규언어 (3) 여집합과 준동형의 역상), `transition-monoid`의 (1)–(4) ((1) δ_{uv} = δ_v ∘ δ_u (2) 전이 모노이드 (3) **정규 ⇔ 유한 모노이드가 알아본다**, |T(𝒜)| ≤ nⁿ (4) nⁿ 에 이르는 예), `syntactic-monoid`의 (1)–(4) ((1) 합동 (2) Syn(L) 과 h_L (3) ∼_L 과 ≡_L (4) 여집합), `syntactic-monoid-is-the-smallest`의 (1)–(4) ((1) 전사 준동형은 h_L 을 거친다 (2) 정규 ⇔ Syn(L) 이 유한, 크기가 가장 작다 (3) T(𝒜_L) ≅ Syn(L) (4) n ≤ |Syn(L)| ≤ nⁿ), `generating-function-of-a-regular-language`의 (1)–(3) ((1) 행렬의 거듭제곱 (2) 특성다항식의 점화식 (3) **유리함수**), `counting-words-of-regular-languages`의 (1)–(4) ((1) bb (2) aba (3) 길이의 빈틈, a^{2^k} (4) 유리함수이지만 정규언어가 아니다).

오토마타와 형식언어 5단원(문맥자유문법)에서 증명되어 번호로 인용하는 것: `context-free-grammar`의 (1)–(5) ((1)(i)–(iii) 유도 잇기 (2) 단어에서 멈춘다 (3) 첫 규칙 (4) 들어 있는 문법 (5)(i)(ii) 변수의 이름, 서로소로 바꾸기), `splitting-a-derivation`의 (1)–(4) ((1) 둘로 (2) 기호마다 (3) L_{xy} = L_xL_y (4) **만드는 언어에 대한 귀납**), `derivation-tree`의 (1)–(8) ((1) 모양 (2) 귀납법 (3) 무게 (4) 유일한 읽기 (5) 재귀 (6) 수확과 크기 (7) 바꿔 넣기, 부분나무 (8) 가장 긴 길), `derivations-and-derivation-trees`의 (1)–(3) ((1) **유도 ⇔ 나무**, 길이 = 크기 (2)(i)–(iii) 맨 왼쪽 유도와 나무의 전단사 (3) 맨 왼쪽 유도로 바꾸기), `ambiguous-grammar`의 (1)–(3) ((1) 맨 왼쪽 유도로 (2)(a)(b) 규칙마다의 판정 (3) 같은 언어의 두 문법), `balanced-words-and-equal-counts`의 (1)–(3) ((1)(i)–(iii) 쪼개기 aubv, S → aSbS | ε, 모호하지 않다 (2)(i)(ii) D₌ 의 문법, 모호하다 (3) 둘 다 정규언어가 아니다), `operations-on-context-free-languages`의 (1)–(5) ((1) 유한 언어 (2) **대입** (3) 합집합, 이어 붙이기, 별 (4) 뒤집기 (5) 준동형의 상), `right-linear-grammars`의 (1)–(3) ((1)(i)(ii) 문법에서 오토마톤 (2) 오토마톤에서 문법, 모호하지 않다 (3) **정규 ⇔ 오른쪽 선형**, 정규언어는 문맥자유언어), `counting-balanced-words`의 (1)–(3) ((1) A = 1 + X²A² (2) 유리함수가 아니다 (3) 카탈란 수).

오토마타와 형식언어 6단원(촘스키 정규형과 펌핑)에서 증명되어 번호로 인용하는 것: `removing-empty-rules`의 (1)–(3) ((1) 지워지는 변수 찾기 (2) 지워지는 기호열 (3) L_A(G′) = L_A(G) − {ε}), `removing-unit-rules`의 (1)–(3) ((1) |V| − 1걸음 (2) 언어가 같다 (3) 오른쪽은 있던 것뿐), `chomsky-normal-form`의 (1)–(3) ((1) 글자를 바꾸고 자르기 (2) **정규형 G₃** (3) 언어로 읽기, 거꾸로), `trees-in-chomsky-normal-form`의 (1)–(4) (n = |w|, h 는 높이. (1) 크기 2n − 1 (2) h ≤ n ≤ 2^{h−1} (3) 첫 규칙 (4) 유한 개), `pumping-lemma-for-context-free-languages`의 (1)·(2) ((1) p = 2^{|V|} (2) **펌핑 보조정리**), `intersection-with-a-regular-language`의 (1)–(3) ((1) [p, A, q] 의 언어 (2) 교집합의 문법 (3) **닫힘** L ∩ R, L − R), `languages-that-are-not-context-free`의 (1)–(4) ((1) aⁿbⁿcⁿ (2) a^mbⁿa^mbⁿ (3) ww (4) a^{n²}), `context-free-languages-and-boolean-operations`의 (1)–(3) ((1) 교집합 (2) 여집합 (3) ww 의 여집합의 문법).

오토마타와 형식언어 7단원(푸시다운 오토마톤과 판정)에서 증명되어 번호로 인용하는 것: `pushdown-automaton`의 (1)–(5) ((1) 잇기 (2) 뒤에 덧붙이기 (3) 첫 걸음 (4) 스택을 나누기 (5) 기호마다 나누기), `empty-stack-and-accepting-states`의 (1)–(3) ((1)(2) 두 방식 바꾸기 (3) 같은 언어들), `grammars-to-pushdown-automata`의 (1)–(3) ((1) γ ⇒ⁿ w ⇔ n + |w| 걸음 (2) N(𝒫_G) = L(G) (3) 상태 하나), `pushdown-automata-to-grammars`의 (1)–(3) ((1) [p, Z, q] 의 언어 (2) L(G_𝒫) = N(𝒫) (3)(i)–(iv) **문맥자유언어 ⇔ 푸시다운 오토마톤**), `short-derivation-trees`의 (1)–(3) ((1) 비었는가: 높이 ≤ |V| (2) w 를 만드는가: 높이 ≤ |V|(|w| + 1) (3) 정규형에서 무한 ⇔ p ≤ |w| < 2p, p = 2^{|V|}), `cyk-algorithm`의 (1)–(4) ((1) 길이 1 (2) 점화식 (3) S ∈ T(1, n) (4) 칸의 개수 n(n + 1)/2).

오토마타와 형식언어 8단원(결정 문제)에서 증명되어 번호로 인용하는 것: `decision-problems-for-regular-languages`의 (1)–(4) ((1) 옮겨 적기 (2) 받아들이는가 (3)(i)–(iii) 비었는가, 전체인가, 무한한가 (4)(i)–(iii) 포함, 같음, 만나는가. **모두 원시 재귀 관계**), `decision-problems-for-context-free-grammars`의 (1)–(4) ((1) 모든 문법을 적는다 (2) Gen (3) 비었는가, 무한한가 (4) **문맥자유언어는 결정가능**, 거꾸로는 아니다), `counter-machine`의 (1)–(5) ((1) 다음 배치는 하나 (2)(i)–(iv) 상태의 쌍마다 한 종류 (3)(i)–(iii) 계산은 하나 (4)(i)(ii) 멈추는 계산 (5)(i)–(iii) 멈추지 않는 계산), `building-counter-machines`의 (1)–(7) ((1) 품은 기계의 계산 (2) 옮기기 (3) 이어 하기 (4)(i)–(iv) 되풀이 (5)(i)–(iii) 부품 (6) 옮겨 더하기 (7) 복사), `counter-machines-compute-partial-recursive-functions`의 (1)–(3) ((1) **부분 재귀 함수를 깨끗하게 계산한다** (2)(i)(ii) 계산 가능 열거 집합, 입력 x 와 x + 1 (3) 정지 문제), `computation-history-grammars`의 (1)–(5) ((1)(i)–(iv) 끼울 수 있는 관계 (2) 계수기마다의 조건 (3)(i)(ii) 상태의 쌍마다 (4) 문법, x 는 규칙 하나에만 (5) 멈춤 ⇔ L₁ ∩ L₂(x) ≠ ∅), `complements-of-computation-histories`의 (1)–(4) ((1)(i)–(iii) 기록의 꼴 (2) 어긋난 쌍 (3) 여집합의 문법 (4) 전체 ⇔ 멈추지 않음), `intersection-problem-is-undecidable`의 (1)–(3) ((1)(i)(ii) 환원 (2) **INT 는 계산 가능 열거이고 결정가능이 아니다** (3) 문법 하나를 고정해도), `universality-and-equivalence-problems-are-undecidable`의 (1)–(4) ((1)(i)(ii) 환원 (2) **ALL** (3) **EQ, INC** (4) 부호가 가장 작은 같은 문법 least 는 재귀 함수가 아니다).

## 다루지 않은 것과 조심할 것

- **다루지 않은 것**: 튜링 기계, 계산 복잡도, 결정적 푸시다운 오토마톤, 문맥의존 문법, 본질적으로 모호한 언어, 파리크 정리, 촘스키–쉬첸베르제 정리, 그라이바흐 정규형, 비주기 모노이드와 1차 논리. 모호성 문제와 포스트 대응 문제의 결정 불가능성도 싣지 않았다(8단원은 포스트 대응 문제를 거치지 않는다).
- 펌핑 보조정리는 **필요조건**이다. 만족한다고 해서 정규언어인 것이 아니다(`languages-that-are-not-regular` (5)). 문맥자유의 펌핑은 v, y 가운데 **하나는 비어도 된다**(vy ≠ ε).
- 정규언어의 닫힘을 문맥자유언어에 옮겨 쓰지 않는다. 문맥자유언어는 교집합과 여집합에 닫혀 있지 않고, 정규언어와의 교집합에만 닫혀 있다. **무한 개의 합집합**은 정규언어에서도 닫혀 있지 않다.
- Σ 가 바뀌면 여집합이 바뀐다. 정규언어인지는 알파벳을 늘려도 그대로지만(`deterministic-finite-automaton` (8)) "전체인가"는 알파벳마다 다른 물음이다.
- `distinguishing-states` (3)은 상태가 둘 이상일 때만이다. 문맥자유의 판정 가운데 `short-derivation-trees` (3), `cyk-algorithm` 은 촘스키 정규형에서만, (1)(2)는 아무 문법에서나 쓴다. CYK 표는 길이 1 이상인 단어에만 쓴다.
- 8단원의 진술은 **부호인 수의 집합**에 관한 것이다. 아무 알파벳의 오토마톤이나 문법에 쓰려면 먼저 `decision-problems-for-regular-languages` (1), `decision-problems-for-context-free-grammars` (1)로 옮겨 적는다.
- 계산 기록의 **여집합** 쪽은 입력이 x + 1 일 때만 진술했다. 교집합 쪽은 x 이다.

## 책마다 다른 것

- Moore 는 ε-이동의 제거, 촘스키 정규형, 펌핑에서 vy ≠ ε 인 것을 연습문제로 남긴다. Wingbrant 는 왼쪽 몫을 도함수라 부르고, 별을 귀납적으로 정의하며 Σ^* 와 같은 별 기호로 쓴다.
- arXiv 문헌 넷(Moore, Wingbrant, Bojańczyk, Bousquet-Mélou)은 열린 라이선스가 아니다. 문장과 예를 옮기지 않는다. 형식 증명 네 묶음은 진술과 증명의 길만 가리킨다. 쪽수와 위치 적는 법은 `sources.md` 에 있다.
