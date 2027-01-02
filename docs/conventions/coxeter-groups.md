# 반사군과 콕세터 군 (`coxeter-groups`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`. 근계의 n(v, α), s_α, 밑, 바일 군과 딘킨 도형은 `lie-algebras-and-root-systems.md`, 표시 ⟨S \| R⟩ 과 무한 이면체군은 `free-groups-and-covering-spaces.md`, 낱말의 길이 wl 은 `hyperbolic-geometry-intro.md`, 정다면체와 점집합 X_T, …, X_D 는 `symmetry-of-plane-and-space.md` 에 있다.

## 강의 전체에서 지킨 것

- 8단원 49항목, 모두 `group-theory`(정의 8, 보조정리 5, 명제 2, 정리 34). **받아들이는 사실을 새로 두지 않았고 선택 공리(가산·의존 선택 포함)를 쓰지 않았다.**
- 이름은 **콕세터**로 적는다. 벡터공간은 실수 위의 것이고, 반사의 곱은 합성이며 오른쪽 것을 먼저 한다.
- **생성원은 언제나 유한 개이고 번호 1, …, n 을 붙인 열이다.** 부분집합이 아니라 열이므로 콕세터 계는 (W; s_1, …, s_n) 으로 적는다.
- **∞ 는 수가 아닌 기호이다.** m(i, j) = ∞ 인 쌍에는 관계를 두지 않는다. 크기를 견줄 때는 모든 정수보다 크다고 본다(`coxeter-graph`).
- **빈 경우**: 반사 근계 ∅(계수 0, 모든 E 안에서), 자명한 유한 반사군 {i_E}, 크기 0 인 콕세터 행렬(W = {1}, V_M = {0})을 허락한다. **콕세터 그래프는 n ≥ 1 에서만 정한다.** 그래서 크기 0 인 행렬은 기약이라 하지 않고, 양의 정부호·형·분류의 진술도 n ≥ 1 이다.
- **두 쪽의 근**: 1·5단원의 Φ 는 내적공간 E 안의 반사 근계, 2–4단원의 Φ = Φ(M) 은 V_M 안의 근의 집합이다(군이 무한해도 된다). 둘을 잇는 것은 5단원의 `coxeter-presentation-of-a-finite-reflection-group` (2)와 `finite-coxeter-groups-are-positive-definite` (2)이다.
- **왼쪽과 오른쪽**: len(ws_i) 는 wα_i 의 부호, len(s_iw) 는 w⁻¹α_i 의 부호로 정해진다(`length-and-positive-roots` (2)). `word-length-and-half-planes` 는 왼쪽에 곱하는 쪽으로 적혀 있다.
- **정수성을 쓰지 않는다.** 반사 근계의 계수는 실수라서 높이에 대한 귀납, 가장 높은 근, 근열, 쌍대근을 쓸 수 없다. 바일 군의 정리를 옮길 때마다 정수성을 쓴 곳이 없는지 본다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 반사 근계, 길이를 1 로 고치기 | $\Phi$, $\hat{x}$, $\hat{\Phi}$ | `reflection-root-system`. x̂ = ‖x‖⁻¹x. 푸리에 계수의 f̂, 보편 피복의 p̂, 오토마톤의 δ̂ 와 다르다 |
| 반사 근계의 군, 군에서 얻은 근계 | $W(\Phi)$, $\Phi_W$ | `finite-reflection-group`. 근계이면 바일 군의 W(Φ) 와 같은 것. Φ_W 는 s_α ∈ W 인 **단위벡터** 전체 |
| 단순계, 양근, 음근 | $\Delta$, $\Phi^+$, $\Phi^-$, $\Phi^+_\Delta$, $\Phi^+(t)$ | `simple-system-of-a-reflection-root-system`. 근계의 밑과 같은 글자이고, 근계이면 같은 것이다((4)) |
| 단순 반사 | $s_i = s_{\alpha_i}$ | `simple-reflections-generate-a-reflection-group`. 콕세터 계의 생성원 s_i 와 같은 글자 |
| 평면의 단위벡터 | $u(\omega)$ | `angles-between-simple-roots`. (cos ω, sin ω) |
| 계수 2 의 반사 근계 | $\Phi(\mathrm{I}_2(m))$ | `dihedral-reflection-root-systems`. **m ≥ 2**. 그래프의 이름 I_2(m) 은 m ≥ 5 에서만 쓴다 |
| 콕세터 행렬과 성분 | $M$, $m(i, j)$, $\infty$ | `coxeter-matrix-and-coxeter-group`. m(i, i) = 1. **겹수 m_ij = 4⟨ε_i, ε_j⟩²**(`admissible-unit-vectors`)와 다르다 |
| 콕세터 군 | $W(M)$, $s_i = \overline{a_i}$ | 같은 항목. 괄호 안이 행렬이면 콕세터 군, 반사 근계이면 W(Φ) |
| 번갈은 곱 | $\operatorname{alt}_q(g, h)$ | 같은 항목. **g 로 시작하는** 길이 q 의 번갈은 열의 곱. alt_0 = 1. 측도론의 alt(Φ_n, Ψ_n) 과 다르다 |
| 부호 준동형 | $\varepsilon$ | 같은 항목 (3), `coxeter-system` (3). ε(s_i) = −1. 빈 기호열 ε 이 아니다. S_n 에서는 sgn |
| 콕세터 계 | $(W; s_1, \dots, s_n)$ | `coxeter-system`. "**M 의** 콕세터 계"라고 행렬을 밝힌다. W(M) 과 표준 생성원이 M 의 **표준 계** |
| 단순근의 공간과 형식 | $V_M$, $B_M$, $\alpha_i$ | `geometric-form-of-a-coxeter-matrix`. V, B 로 줄인다. V_M = ℝ^n 의 α_i 는 표준기저. B_M 은 내적이 아닐 수 있다 |
| 기하 표현 | $\sigma_i$, $\sigma : W \to GL(V)$ | 같은 항목. 치환 σ, 땋임군의 생성원 σ_i 와 다르다 |
| 두 생성원의 부분군, 사인의 비 | $W_{i,j}$, $p_q$ | `two-generators-in-the-geometric-representation`. W_{i,j} 는 `word-length-and-half-planes` 의 것. p_q 는 항목 안의 이름(m = ∞ 이면 p_q = q) |
| 줄여 쓴 작용 | $wv$ | `root-system-of-a-coxeter-group` 부터. σ(w)v 를 줄인 것 |
| 콕세터 군의 근 | $\Phi(M)$, $\Phi^+$, $\Phi^-$ | 같은 항목. M 만으로 정해진다. 근은 모두 B(β, β) = 1 |
| 근의 반사 | $s_\beta$ | 같은 항목 (5). 여기서는 **W 의 원소**이고, 반사 근계의 s_α 는 E 위의 사상이다. 유한할 때 둘은 `finite-coxeter-groups-are-positive-definite` (2)로 이어진다 |
| 낱말 | $i_1 \cdots i_k$, $\mathbf{i}$, $\mathbf{j}$ | `length-and-positive-roots`. **번호의 열**이고 군의 원소가 아니다. 군의 원소는 그 **곱** s_{i_1}⋯s_{i_k} |
| 길이 | $\operatorname{len}(w)$ | 같은 항목. 바일 군의 len 과 같고(`coxeter-presentation-of-a-finite-reflection-group` (5)), n ≥ 1 이면 wl(w) 와 같다. 기호열의 길이 len(s) 와 같은 이름. 가환대수 입문(`commutative-algebra-intro.md`)의 가군의 길이 len_R M 과 다르다. |
| 뒤집히는 양근 | $\operatorname{Neg}(w)$ | 같은 항목. {β ∈ Φ⁺ : wβ ∈ Φ⁻}. **집합**이고, 바일 군의 N(w) 가 그 원소의 개수에 해당한다 |
| 콕세터 계의 반사 전체 | $T$ | `reflections-and-strong-exchange`. ws_iw⁻¹ 전체. 사상 T 와 같은 글자 |
| 땋임 바꾸기로 이어진다 | $\mathbf{i} \sim \mathbf{j}$ | `matsumoto-theorem`. **낱말** 사이의 관계. 겹글자 지우기는 들어 있지 않다 |
| 나오는 글자의 집합 | $\operatorname{J}(w)$ | 같은 항목 (4). {1, …, n} 의 부분집합이고 생성원의 집합이 아니다 |
| 번호의 부분집합 | $I$, $K$ | 4단원부터. 단위행렬 I_n, 항등사상과 섞이지 않게 부분집합이라고 밝힌다 |
| 표준 매개 부분군과 딸린 것 | $W_I$, $M_I$, $V_I$, $\Phi_I$ | `standard-parabolic-subgroup`. W_{\{i,j\}} = W_{i,j}. Φ_I = Φ ∩ V_I 는 `minimal-coset-representatives` (6) |
| 가장 짧은 대표 | $W^I$ | `minimal-coset-representatives`. **왼쪽 잉여류 uW_I 의** 대표. 모든 i ∈ I 에서 len(us_i) > len(u). 위의 I 는 지수가 아니다 |
| 가장 긴 원소, 단순근의 자리바꿈 | $w_0$, $w_I$, $\tau$ | `longest-element-of-a-coxeter-group`. 유한할 때만. w_I 는 W_I 의 것. w_0α_i = −α_{τ(i)}. 무한 이면체군의 τ 와 다르다 |
| 콕세터 그래프 | $\Gamma_M$ | `coxeter-graph`. 꼭짓점은 번호 1, …, n. 그림에서 번호는 점 아래, 표는 선 위에 적고 표 3 은 적지 않는다. 그래프의 이웃 Γ_G(v) 와 다르다 |
| 기약 성분 | $W_{C_1}, \dots, W_{C_r}$ | `components-of-a-coxeter-group`. C_k 는 Γ_M 의 연결 성분(번호의 집합)이고 방 C_Δ 가 아니다 |
| 단순계의 콕세터 행렬, 두 공간의 비교 | $M$, $e_i$, $\iota$ | `coxeter-presentation-of-a-finite-reflection-group`. **이 항목에서만** V_M 의 단순근을 e_i 로 쓴다(α_i 는 E 의 것). ι(e_i) = α̂_i |
| 방, 닫힌 방 | $C_\Delta$, $\overline{C}_\Delta$ | `closed-chamber-is-a-fundamental-domain`. n = 0 이면 둘 다 E |
| 점과 직교하는 단순근의 번호, 직교하는 근 | $I(x)$, $\Phi_X$, $\Phi_x$ | 같은 항목. I(x) 는 번호의 집합, Φ_X 는 X 의 모든 점과 직교하는 근 전체. 안정자는 W_x |
| 내적이 음수인 양근의 수 | $\operatorname{N}(y)$ | `orbit-lengths`. **E 의 점**의 함수. 바일 군의 N(w)(원소의 함수)와 다르다 |
| 한 칸 오른다, 브루하트 순서 | $y \to w$, $y \sqsubseteq w$ | `bruhat-order`. y → w 는 y⁻¹w ∈ T 이고 길이가 **정확히 1** 느는 것. ⊑ 는 부분순서와 매트로이드의 항목에서는 일반 순서의 기호로도 쓴다 |
| 길이의 다항식 | $X(q)$, $W^I(q)$, $\operatorname{Pc}_W(q)$ | `poincare-polynomial-of-a-coxeter-group`. **W 가 유한할 때만**. ℤ[q] 의 원소. Pc_W 는 군만이 아니라 생성원에도 달려 있다. 모형론의 Pc(A) 와 다르다 |
| 인수 | $g_k = 1 + q + \cdots + q^{k-1}$ | `poincare-polynomials-of-the-classical-types`. `q-binomials-and-inversions` (4)의 g_i 와 같은 식. k 를 "차수"라 부르지 않는다. q-정수의 기호를 두지 않는다 |
| 번호 전체 | $S = \{1, \dots, n\}$ | `alternating-sum-over-parabolic-subgroups` 에서만. 생성원의 집합이 아니라 번호의 집합 |
| 그래프의 형 | $\mathrm{A}_n$, $\mathrm{B}_n$, $\mathrm{D}_n$, $\mathrm{E}_n$, $\mathrm{F}_4$, $\mathrm{H}_n$, $\mathrm{I}_2(m)$ | `positive-definite-coxeter-graph`. 로만체 + "형". 번호는 아래 "번호" |
| 형식의 행렬 | $A_M$ | 같은 항목. (i, j) 성분이 B_M(α_i, α_j) |
| 황금비 | $\gamma$ | `label-five-inequality`, `root-system-h4`, `root-system-h3`. (1 + √5)/2. `icosahedral-rotation-group` 과 같은 글자, 정수론 3 의 α 와 같은 수 |
| X형 성분의 개수 | $c_{\mathrm{X}}(\Phi)$ | `classification-of-finite-coxeter-groups` (4) |
| H₄형, H₃형의 근 | $\Phi(\mathrm{H}_4)$, $\Phi(\mathrm{H}_3)$, $\Psi$ | `root-system-h4`(ℝ⁴ 의 단위벡터 120개), `root-system-h3`(x₁ = 0 인 30개, **ℝ⁴ 안에 있다**). Ψ ⊆ ℝ³ 은 앞 좌표를 뺀 것((4)) |

**항목 안에서만 쓰는 이름**: δ(`infinite-coxeter-group-examples`), θ : V_{M_I} → V(`standard-parabolic-subgroup` (4). 가장 높은 근이 아니다), L(`components-of-a-coxeter-group` (5)의 콕세터 행렬), R, Ψ(`finite-coxeter-groups-are-positive-definite` (3). H₃ 의 Ψ 와 다르다), O(궤도, `orbit-lengths`), F(ℝ⁴ 의 x₁ = 0 인 부분공간, `root-system-h3`).

## 용어

- **반사 근계**는 근계에서 정수 조건과 "E 를 생성한다"를 뺀 것이다(`reflection-root-system`). 책은 그냥 root system 이라 부르고, 이 사이트의 **근계**는 정수 조건이 있는 것이다. 단위벡터일 것도 요구하지 않는다.
- **유한 반사군**이라고 늘 "유한"을 붙인다. 쌍곡기하 입문의 반사군은 쌍곡평면의 것이다. 정의의 "유한한 부분군"은 뺄 수 없다.
- **"단순근"은 둘이다**: 단순계의 원소(1단원, E 안)와 V_M 의 기저 α_1, …, α_n(2단원). 유한할 때 뒤의 것은 Φ(M) 의 단순계가 된다. **"양근"**도 단순계에 관한 것과 Φ(M) 의 것이 있다.
- **"계수"는 셋이다**: 반사 근계의 계수(rank, dim span Φ), 단순근으로 쓴 계수(coefficient, **실수**), 다항식의 계수. 콕세터 계의 생성원의 개수는 진술에서 계수라 하지 않고 "크기가 n 인 콕세터 행렬"이라 한다.
- **"반사"는 셋이다**: 내적공간의 반사 s_α, 근의 반사 s_β ∈ W, **콕세터 계의 반사**(T 의 원소). 유한 반사군에서는 군에 속하는 E 의 반사가 정확히 T 이다(`coxeter-presentation-of-a-finite-reflection-group` (4)).
- **낱말**, **글자**, **곱**, **가장 짧은 낱말**은 `length-and-positive-roots`, 글자를 **지운** 낱말은 `reflections-and-strong-exchange`, **부분낱말**(띄엄띄엄 골라도 된다)은 `exchange-and-deletion-conditions`. 바일 군 항목은 가장 짧은 낱말을 "가장 짧은 표현"이라 한다. 군과 생성열만 주어진 자리에서도 같은 말을 쓴다(`matsumoto-theorem`).
- **땋임 바꾸기**는 번갈아 나오는 m(i, j)개의 글자를 바꾸는 것, **겹글자 지우기**(`word-problem-in-coxeter-groups`)는 이웃한 같은 두 글자를 지우는 것이다. 앞의 것만 ∼ 에 든다.
- **교환 조건을 만족하는 생성열**(`matsumoto-theorem`)은 콕세터 계임을 모르는 채로 쓰는 말이고, 그 결론이 콕세터 계라는 것이 `exchange-condition-characterizes-coxeter-systems` 이다. 정의의 조건은 len(s_iw) **≤** len(w), 가장 짧은 낱말, 왼쪽 곱이다. **강한 교환**은 아무 반사 t ∈ T, 가장 짧지 않아도 되는 낱말이다.
- **표준 매개 부분군**은 W_I, **매개 부분군**은 그 켤레 uW_Iu⁻¹ 이다. 항목의 제목과 단원 글의 "매개 부분군"은 표준인 것을 가리킬 때가 있다. 진술에서는 구별한다.
- **표**는 콕세터 그래프의 변에 붙은 값(label)이고, 표로 만든 목록을 말하는 "표의 도형"(딘킨 도형의 분류)의 표와 다르다. 이 강의는 A_n, B_n, …의 모음을 **목록**이라 부른다. **표를 낮춘다**는 값을 줄이거나 꼭짓점 일부만 남기는 것(`lowering-labels-keeps-positive-definiteness` (1)).
- **표가 붙은 그래프의 부분**은 꼭짓점의 부분집합 위의 유도 부분그래프에 표를 그대로 둔 것이다. 변만 빼거나 표를 바꾼 것은 부분이 아니다.
- **기약**은 콕세터 행렬과 콕세터 계의 성질이고 군의 성질이 아니다(`coxeter-systems-with-isomorphic-groups` (3)). 기약 표현, 기약 근계와 구별한다.
- **형**: 콕세터 계가 **X형** = 콕세터 그래프가 X 와 동형. **X형 성분**은 그 위의 부분이 X 와 동형인 연결 성분, **X × Y형**은 연결 성분의 형이 X 와 Y 둘인 것이다. 6단원과 7단원의 두 정의는 A, B, D, I_2(m) 에서 같다. 교대군 A_n, 이면체군 D_n 과 구별한다. W 가 D_n형이라는 말은 이면체군이라는 말이 아니다.
- **번호**(목록의 약속): 딘킨 도형의 분류와 같다. B_n 의 표 4 는 {n − 1, n}, D_n 은 n 을 n − 2 에 잇고, E_n 은 {1, 3}, {2, 4} 와 3 부터의 사슬, F_4 의 표 4 는 {2, 3}. **H_n 의 표 5 는 {1, 2}** 이다. 범위는 A(n ≥ 1), B(n ≥ 2), D(n ≥ 4), I_2(m)(m ≥ 5)라 겹치지 않는다.
- **딘킨 도형에서 옮기기**(`coxeter-graph` (4)): 화살표를 버리고 겹수 1, 2, 3 을 표 3, 4, 6 으로 바꾼다. 그래서 **B_n형과 C_n형(n ≥ 3) 근계의 콕세터 그래프는 둘 다 B_n**, G₂형은 I_2(6)이다. "C_n형", "G₂형"은 근계의 말이고 콕세터 그래프의 형으로 쓰지 않는다.
- **방**은 단순계가 정하는 것으로 정의한다(`closed-chamber-is-a-fundamental-domain`). 거울을 뺀 나머지의 연결 성분으로 정하는 책이 있다. 쌍대공간의 C(`geometric-representation-is-faithful` (3))는 이름만 "쌍대공간의 방"이고 V^∨ 안에 있다.
- **늘인다, 줄인다**(`bruhat-lifting-property`): 생성원 s 가 w 를 늘인다 = len(sw) = len(w) + 1. **왼쪽 곱**이 기준이고 오른쪽 꼴은 (5)이다. **오르는 길**은 한 칸 오르기를 이은 열이다.
- **푸앵카레 다항식**은 길이로 정한다. 쌍대불변식 대수의 차원으로 정하는 책의 다항식과 같다는 것은 다루지 않는다.
- **결정학적**이라는 말은 `crystallographic-coxeter-groups` (1)의 세 조건을 만족하는 **유한** 콕세터 계에 쓴다.

## 다른 강의와 겹치는 이름과 기호

- **리 대수와 근계**: Φ, Δ, Φ⁺, W(Φ), len, s_i, w₀ 는 근계이면 같은 것이다. 다른 것은 N(w) 와 N(y), 겹수 m_ij 와 m(i, j), 가장 높은 근 θ 와 사상 θ, 허용열 ε_i 와 부호 준동형 ε. A_n형 등은 그쪽에서 도형과 근계의 형, 여기서 그래프와 콕세터 계의 형이다.
- **교환 조건**: 콕세터 계의 것과 매트로이드의 기저의 것(`bases-of-a-matroid` (4))은 다른 조건이다. 여기 것은 "콕세터 계의 교환 조건"이라 밝힌다.
- **땋임 관계**: `braid-group` 의 것은 σ_iσ_{i+1}σ_i = σ_{i+1}σ_iσ_{i+1} 하나이고, 여기의 것은 m(i, j) 개씩의 번갈은 곱의 등식이다(m = 2 이면 교환, m = 3 이면 그쪽과 같은 꼴). 땋임군의 생성원은 제곱이 항등원이 아니다.
- **방, 닫힌 방**: 쌍곡기하의 열린 방·닫힌 방(`reflection-polygon`)은 거울 반평면 열이 정하는 ℌ 의 부분집합이다. 그쪽의 m_{i,j} 는 만나는 쌍의 각이고 떨어진 쌍에는 없다.
- **낱말, 글자**: 자유군의 낱말은 S^± 위의 기호열, 땋임 낱말은 σ_i^{±1} 의 열이다. 여기의 낱말은 번호의 열이고 역글자가 없다. 오토마타의 **부분단어**는 이어져 있는 조각이고 여기의 **부분낱말**은 띄엄띄엄 골라도 된다.
- **기약 성분**: 유한군의 표현론은 표현의 분해에 나오는 기약 표현, 리 대수와 근계는 근계의 조각에 쓴다. 여기서는 부분군 W_{C_k} 이다.
- **푸앵카레 다항식**은 푸앵카레 보조정리(벡터 미적분, 미분형식)와 상관없다.
- **형, 유형**: 평면과 공간의 대칭의 회전극의 **형**, 정다면체의 **유형** {p, q} 와 콕세터 그래프의 형은 다른 말이다. 유형 {p, q} 와 {q, p} 는 콕세터 그래프로는 같다(`symmetries-of-regular-polyhedra-as-coxeter-groups` (2)).
- **len**: 기호열의 길이, 바일 군의 길이, 가군의 길이 len_R M 과 같은 이름이다.
- 가군 2(`modules-2.md`)와 겹치는 것: 브루하트 순서의 **올림 성질**과 그 강의의 준동형의 **올림**(`finitely-generated-projective-module`)은 다르다.
- 퀴버의 표현론 입문(`quiver-representations-intro.md`)과 겹치는 것: 그 강의의 s_i(`reflections-on-dimension-vectors`)는 ℤ^{Q₀} 위의 사상이고 σ_iQ 는 화살표를 뒤집은 퀴버라 기하 표현의 σ_i 가 아니다. m_ij 는 화살표의 수이고 m(i, j) 가 아니다. **콕세터 변환**과 **콕세터 함자**(`coxeter-functors`)는 그 강의에 있다.
- **매끄러운 다양체**(`smooth-manifolds.md`)의 **푸앵카레 다항식**은 드람 코호몰로지의 차원을 계수로 하는 다항식이고 길이로 정하는 여기의 것과 이름만 같다.

## 증명되어 번호로 인용하는 것

반사군과 콕세터 군 1단원(반사 근계와 단순계)에서 증명되어 번호로 인용하는 것: `reflection-root-system`의 (1)–(5) ((1) s_α(β) ∈ X 만 보면 된다 (2) 근계 ⇔ span Φ 안에서 n(β, α) 가 모두 정수 (3) Φ̂, 반사는 같다 (4)(i)–(iii) 부분공간, 직교하는 합집합, 직교사상 (5) 계수 0, 1), `finite-reflection-group`의 (1)–(5) ((1) 원소는 직교사상, w(Φ) = Φ (2) us_αu⁻¹ = s_{u(α)} (3) Φ 위의 값으로 정해진다, 유한 (4) **모든 유한 반사군은 W(Φ_W)** (5) W(Φ̂) = W(Φ)), `simple-system-of-a-reflection-root-system`의 (1)–(7) ((1)(i)–(iii) span Φ 의 기저, 두 단순근의 내적 ≤ 0 (2) **Φ-정칙인 t 마다 단순계가 하나** (3) 모든 단순계는 이렇게 나온다 (4) 근계이면 밑 (5) 직교사상 (6) 단순근의 일부 (7) Δ̂), `simple-reflections-generate-a-reflection-group`의 (1)–(5) ((1) s_i 는 Φ⁺ − {α_i} 를 보존 (2) 근은 단순근을 옮긴 것 (3) **생성** (4) 단순계 쪽으로 옮기기 (5) 단순계는 서로 옮겨진다), `angles-between-simple-roots`의 (1)–(4) ((1) 평면의 반사와 회전 (2) **⟨α̂, β̂⟩ = −cos(π/m)** (3) m = 2, 3, 4, 6 의 값 (4) 각을 재는 평면), `dihedral-reflection-root-systems`의 (1)–(4) ((1) 근 2m개, 군의 원소 2m개, m ≥ 3 이면 D_m (2) 단순계 {u(0), u(π − π/m)} (3) **계수 2 이면 이것뿐** (4) 근계로 만들 수 있는 것은 m = 2, 3, 4, 6).

반사군과 콕세터 군 2단원(콕세터 군과 기하 표현)에서 증명되어 번호로 인용하는 것: `coxeter-matrix-and-coxeter-group`의 (1)–(6) ((1) 관계 줄이기 (2) 보편 성질 (3) 부호, ord(s_i) = 2 (4) 땋임 관계 (5)(i)–(iv) n ≤ 2, 원소 2m개와 D_∞ (6) 번호 바꾸기), `coxeter-system`의 (1)–(5) ((1)(가)–(다) 판정 (2) 보편 성질 (3) 부호 (4) 옮기기 (5) 번호 바꾸기), `geometric-form-of-a-coxeter-matrix`의 (1)–(6) ((1) 형식의 값, B = L_A (2) 반사 (3)(i)(ii) 두 반사 (4) **기하 표현** (5) **ord(s_is_j) = m(i, j)**, s_i 는 서로 다르다 (6) 행렬은 계가 정한다), `two-generators-in-the-geometric-representation`의 (1)–(4) ((1) 사인의 비 (2) σ(u_q)α_i (3)(i)–(v) W_{i,j} 의 원소, 콕세터 계 (4) m 이 홀수, 짝수), `geometric-representation-is-faithful`의 (1)–(4) ((1) **단사** (2) **길이와 부호**(오른쪽 곱) (3) 쌍대공간의 방 (4) 두 생성원의 길이), `root-system-of-a-coxeter-group`의 (1)–(5) ((1) 양근과 음근 (2) B(β, β) = 1, 상수배는 ±1 (3) **s_i 가 음근으로 보내는 양근은 α_i 뿐** (4) Φ 유한 ⇔ W 유한 (5) 근의 반사, ws_βw⁻¹ = s_{wβ}), `infinite-coxeter-group-examples`의 (1)–(3) ((1) m(i, j) = ∞ 이면 무한군 (2) 밀어내기 (3) (3, 3, 3), (4, 4, 2), (6, 3, 2)).

반사군과 콕세터 군 3단원(길이와 교환 조건)에서 증명되어 번호로 인용하는 것: `length-and-positive-roots`의 (1)–(4) ((1)(i)–(iii) 길이의 성질 (2) **길이와 근의 부호**(양쪽) (3) **len(w) = \|Neg(w)\|** (4) 뒤집히는 양근의 목록), `reflections-and-strong-exchange`의 (1)–(4) ((1) Φ⁺ → T 는 전단사 (2) 길이의 비교 (3) **강한 교환** (4) 지우는 자리는 하나, len(wt) < len(w) 인 t 는 len(w)개), `exchange-and-deletion-conditions`의 (1)–(5) ((1) **교환** (2) **삭제** (3) 부분낱말, k − len(w) 는 짝수 (4) 끝 글자 (5) 양쪽에서 곱하기), `matsumoto-theorem`의 (1)–(4) ((1) 콕세터 계는 교환 조건을 만족 (2) **땋임 바꾸기로 이어진다** (3) **모노이드로 옮기기** (4) J(w)), `exchange-condition-characterizes-coxeter-systems`의 (1)·(2) ((1) M 은 콕세터 행렬 (2)(i)–(iv) **콕세터 계 ⇔ 교환 조건 ⇔ 삭제 조건**), `word-problem-in-coxeter-groups`의 (1)–(3) ((1) 겹글자가 나타난다 (2) 가장 짧은지 가리기 (3) **같은 원소인지 가리기**), `symmetric-group-as-a-coxeter-group`의 (1)–(4) ((1) **len(σ) = inv(σ)** (2) **콕세터 계**, 생성원 n − 1개 (3) 반사는 호환, 부호는 sgn (4) 가장 긴 원소).

반사군과 콕세터 군 4단원(매개 부분군과 잉여류)에서 증명되어 번호로 인용하는 것: `standard-parabolic-subgroup`의 (1)–(4) ((1) **W_I 는 M_I 의 콕세터 계** (2) w ∈ W_I ⇔ J(w) ⊆ I, 길이가 같다 (3)(i)–(iii) W_I ∩ W_K = W_{I∩K} (4) 근), `minimal-coset-representatives`의 (1)–(6) ((1)(i)–(iii) 근으로 쓴 조건 (2) **분해 w = uv** (3) **가장 짧은 대표**, \|W\| = \|W^I\|·\|W_I\| (4) 두 단계 (5) 왼쪽 꼴 w = vx (6) **Φ ∩ V_I = Φ_I**), `longest-element-of-a-coxeter-group`의 (1)–(5) ((1)(가)–(라) 유한할 조건 (2) **w₀**, len(w₀) = \|Φ⁺\| = \|T\| (3) 길이를 뒤집는다 (4) τ (5)(i)(ii) 잉여류의 가장 긴 원소), `coxeter-graph`의 (1)–(4) ((1) 그래프와 행렬 (2) 동형과 번호 바꾸기 (3)(i)(ii) 변과 교환, 기약의 뜻 (4) **딘킨 도형에서**), `components-of-a-coxeter-group`의 (1)–(5) ((1) 둘로 나누기 (2) **기약 성분의 직곱** (3) 근 (4) 유한성과 위수 (5) 직곱은 콕세터 계).

반사군과 콕세터 군 5단원(유한 콕세터 군과 유한 반사군)에서 증명되어 번호로 인용하는 것: `coxeter-presentation-of-a-finite-reflection-group`의 (1)–(5) ((1) **콕세터 표시** (2) **ι 로 두 공간 견주기**, B_M 은 내적 (3) 길이 (4) 군 안의 반사는 근의 반사뿐 (5) 근계이면 m(i, j) ∈ {2, 3, 4, 6}), `finite-coxeter-groups-are-positive-definite`의 (1)–(3) ((1)(가)–(다) **유한 ⇔ 내적** (2) **Φ(M) 은 반사 근계, W ≅ W(Φ)** (3) 각이 맞는 벡터로 만들기), `closed-chamber-is-a-fundamental-domain`의 (1)–(5) ((1) 닫힌 방 안에서는 움직이지 않는다 (2) **궤도마다 한 점** (3) W_x = W_{I(x)} (4) **W_y = W(Φ_y)**, 위수 (5) 여러 점), `chambers-and-simple-systems`의 (1)–(5) ((1) 단순계와 방 (2) 같은 방 (3) **단순 추이성**, 방은 \|W\|개 (4) 정칙인 벡터 (5) 맞은편 방), `orbit-lengths`의 (1)–(3) ((1) W^I 와 궤도 (2) **len(u) = N(u(x))** (3) 한 걸음).

반사군과 콕세터 군 6단원(브루하트 순서와 푸앵카레 다항식)에서 증명되어 번호로 인용하는 것: `bruhat-order`의 (1)–(4) ((1)(i)–(iii) 한 칸 (2) 부분순서, 오르는 길의 길이 (3) 역원 (4) 1 이 가장 작다), `bruhat-lifting-property`의 (1)–(5) ((1)(i)(ii) 한 칸과 생성원 (2) **올림 성질** (3)(i)(ii) 한쪽에만 곱하기 (4)(i)(ii) 양쪽에 곱하기 (5) 오른쪽 곱), `bruhat-subword-property`의 (1)–(5) ((1)(i)–(iii) **부분낱말 판정** (2) 가장 짧지 않은 낱말 (3) y ⊑ yt ⇔ len(yt) > len(y) (4) 아래의 원소는 유한개 (5) 길이가 더해지는 곱), `bruhat-order-of-a-finite-coxeter-group`의 (1)–(4) ((1) w₀ 이 가장 크다 (2)(i)–(iv) 순서를 뒤집는다 (3) W_I 의 순서(무한군이어도 된다) (4) w_I 아래는 W_I), `poincare-polynomial-of-a-coxeter-group`의 (1)–(6) ((1)(i)–(iii) 계수와 값 (2) 번호와 상관없다 (3) **Pc_W = W^I(q)·Pc_{W_I}** (4) 직곱 (5) 대칭 (6) 궤도의 점으로 세기), `alternating-sum-over-parabolic-subgroups`의 (1)–(4) ((1) **Σ(−1)^{\|I\|}W^I(q) = q^{len(w₀)}** (2)(3) Pc_W 를 작은 것으로 정하기 (4) 위수의 관계), `poincare-polynomials-of-the-classical-types`의 (1)–(6) ((1) A_n: g₂⋯g_{n+1} (2) B_n: g₂g₄⋯g_{2n} (3) D_n: g₂g₄⋯g_{2n−2}·g_n (4) 생성원 둘: g₂g_m (5) **위수와 len(w₀) 의 표** (6) 한 단계).

반사군과 콕세터 군 7단원(양의 정부호 콕세터 그래프)에서 증명되어 번호로 인용하는 것: `positive-definite-coxeter-graph`의 (1)–(5) ((1) 동형 (2) 내적 (3) 연결 성분 (4) n ≤ 2 (5) 목록은 연결이고 겹치지 않는다), `lowering-labels-keeps-positive-definiteness`의 (1)–(3) ((1) **낮추기** (2) ∞ 는 없다 (3) 부분), `shape-of-positive-definite-coxeter-graphs`의 (1)–(6) (연결이고 양의 정부호. (1) 나무, 차수 ≤ 3 (2) 표 6 이상이면 n = 2 (3) 특징은 많아야 하나 (4) 한 줄 (5) 표 4 이면 B_n, F₄ (6) 표가 모두 3 이면 A, D, E), `label-five-inequality`의 (1)–(3) ((1) cos(π/5) = γ/2 (2) γ²pq < (p + 1)(q + 1) (3) 부등식의 해), `classification-of-positive-definite-coxeter-graphs`의 (1)·(2) ((1) **연결된 것은 목록뿐** (2) 일반적인 것). 목록의 그래프가 모두 양의 정부호라는 것은 여기가 아니라 8단원의 `classification-of-finite-coxeter-groups` (1)이다.

반사군과 콕세터 군 8단원(존재와 유한 콕세터 군의 분류)에서 증명되어 번호로 인용하는 것: `classification-of-finite-coxeter-groups`의 (1)–(4) ((1) 목록은 모두 양의 정부호 (2) **분류** (3) 모두 나타난다 (4) **유한 반사군의 분류**(직교사상에 의한 켤레까지)), `root-system-h4`의 (1)–(4) ((1) 120개 (2) 단순계와 양근 60개 (3) 내적과 위수 (4) 근은 한 궤도), `root-system-h3`의 (1)–(4) ((1) 30개 (2) 단순계와 양근 15개 (3) 위수와 궤도 (4) 정이십면체와 Ψ), `orders-of-finite-coxeter-groups`의 (1)·(2) ((1) **E₆, E₇, E₈, F₄, H₃, H₄ 의 위수와 len(w₀)** (2) H₃, F₄, H₄ 의 푸앵카레 다항식), `coxeter-systems-with-isomorphic-groups`의 (1)–(3) ((1) m = 2k, k ≥ 3 홀수 (2) n ≥ 3 홀수일 때 B_n형과 A₁ × D_n형(n = 3 이면 A₁ × A₃형) (3) 군만으로는 정해지지 않는다), `crystallographic-coxeter-groups`의 (1)·(2) ((1)(가)–(다) **m(i, j) ∈ {2, 3, 4, 6} ⇔ 바일 군의 콕세터 계 ⇔ 정수 행렬** (2) 기약인 것), `symmetries-of-regular-polyhedra-as-coxeter-groups`의 (1)–(3) ((1) 표준 자리의 표 (2) **유형 {p, q} ⇒ 표 p, q 의 한 줄** (3) 군의 모양: S₄, S₄ × ℤ₂, A₅ × ℤ₂).

## 다루지 않은 것과 조심할 것

- **다루지 않은 것**: 무한 개의 생성원, 다항식 불변식과 그 차수, 약한 순서, 이중 잉여류, 아핀 콕세터 군의 분류, 복소 반사군, 헤케 대수, E₆·E₇·E₈ 의 푸앵카레 다항식, 무한한 콕세터 군의 푸앵카레 급수.
- **s_1, …, s_n 이 서로 다르다**는 것과 s_is_j 의 위수가 정확히 m(i, j) 라는 것은 `geometric-form-of-a-coxeter-matrix` (5)에서야 나온다. 그 앞에서는 관계가 성립한다고만 말한다.
- **형식이 내적이라고 말없이 쓰지 않는다.** B_M 은 퇴화할 수 있고(m(1, 2) = ∞, `infinite-coxeter-group-examples` (3)), 내적인 것은 W 가 유한할 때뿐이다. m(i, j) 가 모두 유한해도 군은 무한할 수 있다.
- 가장 긴 원소, 푸앵카레 다항식, 번갈은 합에는 "W 는 유한군"이 있어야 한다. 잉여류의 분해, 브루하트 순서, W_I 의 순서는 무한군에서도 된다.
- y ⊑ w 이면 len(y) ≤ len(w) 이지만 거꾸로는 아니다. s_1 과 s_2 는 길이가 같고 견줄 수 없다.
- 두 근의 합으로 단순근을 가리는 근계의 논법은 반사 근계에서 쓸 수 없다. I_2(5) 를 넣어 본다.
- 일반 문장에는 n = 0, n = 1, m = ∞, 연결되지 않은 그래프, I_2(5), B₂(표 4)를 넣어 본다.
- "콕세터 군이 X형"은 콕세터 계를 정한 뒤의 말이다. I_2(6)형의 군과 A₁ × A₂형의 군은 동형이다.

## 판과 책에 따라 다른 것

- **잉여류의 쪽**: Lusztig 의 Lemma 9.7 은 W_Ia 꼴의 잉여류를 쓰고 이 사이트는 uW_I 를 쓴다. 대표의 집합의 기호 W^I 는 같다. 왼쪽 꼴은 `minimal-coset-representatives` (5).
- **브루하트 순서의 정의**: Lusztig 2.1 은 이 사이트와 같고(기호는 ≤), Geck–Malle 와 Armstrong 은 부분낱말로 소개한다. 같다는 것이 `bruhat-subword-property` (1)이다.
- **번호**: Geck–Malle 의 Table 3 은 B_n 의 표 4 인 변이 1 과 2 사이에 있고 D_n 의 번호도 다르다. H₃, H₄ 는 이 사이트와 같다(표가 차례로 5, 3 과 5, 3, 3). Singla 의 목록에는 번호가 없고 목록을 Dynkin+ 라 부른다.
- **형식의 크기**: Geck–Malle 의 표준 카르탕 행렬의 성분은 여기의 B_M(α_i, α_j) 의 두 배이다.
- **푸앵카레 다항식**: Geck–Malle 1.4 는 쌍대불변식 대수로 정한다. 인수의 첨자는 같은 수이다.
- **표**: Singla 는 위수가 4 이상일 때만 표를 적는다. 이 사이트는 3 도 표로 세되 그림에는 적지 않는다.
- **∞**: mathlib 는 0 으로 적고 생성원이 무한 개여도 된다. Singla(Definition 1.11)는 군과 생성원의 **집합**의 쌍을 콕세터 계라 하고, 그런 쌍이 있는 군을 콕세터 군이라 한다.
- **근계**: Singla 와 Armstrong 의 root system 은 정수 조건이 없는 것(여기의 반사 근계)이고, Armstrong 은 공간을 생성할 것을 요구한다. 정수 조건을 더한 것이 그쪽의 crystallographic root system 이다. Singla 는 Theorem 1.20 앞에서 형식이 비퇴화라고 적지만 모든 콕세터 행렬에서 그런 것은 아니다.
- **매개 부분군**: Geck–Malle 의 parabolic subgroup 은 점들을 모두 고정하는 부분군이다. 유한 반사군에서 그것이 여기의 매개 부분군이라는 것이 `closed-chamber-is-a-fundamental-domain` (5)이다.
- 네 arXiv 출처(Singla, Armstrong, Lusztig, Geck–Malle)는 모두 열린 라이선스가 아니다. 문장과 예를 옮기지 않는다. 증명이 있는 것은 주로 Lusztig 이고 나머지는 대부분 다른 책으로 미룬다.
