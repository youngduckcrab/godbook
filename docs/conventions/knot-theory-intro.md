# 매듭 이론 입문 (`knot-theory-intro`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- 8단원 56개 항목. 분야는 low-dimensional-topology 51개, group-theory 3개(`two-generator-one-relator-torus-groups`, `braid-group`, `artin-action-on-free-group`), ring-theory 2개(`laurent-polynomial-ring`, `minor-ideals-over-a-domain`)이다. **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.** 다이어그램 전체의 집합을 만들지 않고 "다이어그램마다 대상을 하나씩 정하는 규칙"이라고만 말한다.
- **다이어그램은 그림이 아니라 방향 있는 자료 (C, ε, ν, k)이다.** 걸으면서 교차점의 이름, 위아래, 부호를 적은 것이다. 평면에 그릴 수 없는 자료도 들어 있다(출처들이 가상 매듭이라 부르는 것). "가상"이라는 말은 가상 세잎매듭·가상 호프 연환이라는 예의 이름과 단원 글에서만 쓴다. **평면에만 맞는 정리에는 언제나 "평면"을 가정에 적는다.**
- **공간의 매듭과 그 여공간을 정의하지 않는다.** 라이데마이스터 정리, 알렉산더 정리(모든 연환은 닫힌 땋임이다), 마르코프 정리의 어려운 방향은 출처의 말로만 적는다. KG(D) 를 여공간의 기본군이라 부르지 않는다. 평면의 정의(`planar-diagram`)가 그림으로 그릴 수 있다는 것과 같다는 것도 증명하지 않는다.
- **스켕 관계는 "존스 다항식이 만족한다"로만 진술한다.** 스켕 관계가 존스 다항식을 정한다는 것과, 교차점을 몇 개 바꾸면 풀린다는 것은 이 넓은 다이어그램에서는 거짓이다(가상 세잎매듭). 쓰지 않는다. 괄호가 세 규칙으로 정해진다는 것은 `kauffman-bracket` (3)이 증명한다.
- 고르는 곳이 없다: 𝖠𝗅_D 는 연관원 가운데 정해진 꼴로, 다이어그램의 군은 변 전체로 만든 표시로, 땋임의 닫힘은 낱말의 자리로 정한다.
- 싣지 않은 것: 공간의 매듭과 여공간, 위 세 정리의 증명, 사이페르트 곡면과 종수, 호몰로지로 정의하는 불변량, 가상 매듭으로 같으면 보통의 뜻에서도 같다는 정리, 알렉산더 다항식의 대칭 𝖠𝗅(t⁻¹) ≐ 𝖠𝗅(t), 자유군 위의 땋임군 작용의 단사성과 버라우 표현의 충실성, 테이트의 꼬임수 추측, 유리 엉킴의 분류.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 연환 다이어그램 | $D = (C, \varepsilon, \nu, k)$ | `link-diagram`. C 는 교차점의 유한집합, ε_c ∈ {1, −1} 은 **교차점의 부호**, ν ∈ S_{P_C} 는 **다음 통과**, k 는 **교차점 없는 원의 개수**(C = ∅ 이면 k ≥ 1). ε 은 자유군 강의의 빈 낱말이 아니다 — **이 강의에서 자유군의 항등원은 e 로 쓴다**. ν 는 곡면의 법벡터 ν_𝐱, 측도 ν 와 다르다 |
| 통과 | $o$, $u$, $w$, $c_o$, $c_u$, $P_C$ | 같은 항목. P_C = C × {o, u}, c_o 는 **위 통과**, c_u 는 **아래 통과**. w 는 원의 표시에만 쓴다 |
| 다이어그램의 변 | $E_D = P_C \cup (\{1, \dots, k\} \times \{w\})$ | 같은 항목. **통과 p 는 p 에서 나와 ν(p) 로 가는 변을 함께 뜻한다.** q 로 들어오는 변은 ν⁻¹(q). 원 (i, w) 도 변이다. 그래프의 변의 집합 E 와 다르다 |
| 교차점이 없는 다이어그램 | $\bigcirc$, $\bigcirc\bigcirc$ | 같은 항목. ○ 는 교차점이 없고 원이 하나인 것 |
| 다이어그램의 코드 | O1+ U2+ … | 같은 항목. 괄호로 성분을 묶는다. 계산 가능성의 부호 code, 부호 이론의 부호와 다르다 |
| 다이어그램의 동형 | $h$, $\hat h$ | 같은 항목. 교차점의 이름 바꾸기. ĥ 은 통과(와 원)로 옮긴 것 |
| 교차점 지우기, 덩어리 표시 | $D - S$, $P_S$, $m_S$, $(W_i)$, $\rho$ | `deleting-passes`. ν 를 P_C − P_S 로 내린 것은 그래프 이론 2 의 ν_{↓A}(`first-return-permutation`). m_S 는 지우며 새로 생기는 원의 개수, ρ ∈ S_I 는 덩어리의 차례 |
| 라이데마이스터 움직임 | R1, R2, R3 | `reidemeister-moves`. **괄호 없이 쓴다.** 괄호 붙은 (R1) 은 다른 항목들의 조건 이름표이다. R1, R2 는 지우는 쪽이 움직임이고 더하는 쪽은 "거꾸로"이다 |
| R3 의 꼴 | $(\alpha, \beta, \gamma; \varepsilon_1, \varepsilon_2, \varepsilon_3)$, R3⁺ | 같은 항목. αε₂ = βε₃, γε₂ = βε₁ 을 만족하는 16가지. R3⁺ 는 `reducing-the-third-move` 에서 꼴이 (1, 1, 1; 1, 1, 1) 또는 (−1, −1, −1; 1, 1, 1) 인 것 |
| 다이어그램의 동치 | $D \sim E$ | `equivalence-of-link-diagrams`. 이름 바꾸기와 세 움직임(과 거꾸로)으로 오갈 수 있다. 이 사이트가 쓰지 않는 점근 기호 ∼, 류군의 ∼ 과 다르다 |
| 거울상, 뒤집기, 교차점 바꾸기 | $D^-$, $D^{\mathsf r}$, $D^{\times S}$, $D^{\times}$, $\tau_S$ | `mirror-reverse-crossing-change`. **D⁻ = (C, −ε, ν, k) 는 부호만 바꾼다.** 위아래를 모두 바꾼 D^× 를 거울상이라 하는 문헌이 있어 구별한다. D^𝗋 = (C, ε, ν⁻¹, k). D^× = D^{×C}. 정역 D 의 가역원 전체 D^× 와 글자가 같다 |
| 성분의 집합, 따라가는 대응 | $\operatorname{Comp}(D)$, $h_*$, $\theta$ | `components-and-moves`. E_D 의 분할. 원시 재귀 함수의 표기 Comp_n 과 다르다. h_* 는 유도 준동형 f_* 와 다르다 |
| 꼬임수, 고리를 붙인 것 | $\operatorname{wr}(D)$, $D^+$ | `writhe`. D⁺ 는 거기에 R1 을 하면 D 가 되는 것((5)(i))이고 스켕 관계의 D₊ 와 다르다. 부호의 합. **불변량이 아니다.** 꼬임 부분가군, 곡선의 열률과 다르다 |
| 연결수 | $C_{X,Y}(D)$, $\operatorname{lk}_{X,Y}(D)$, $\operatorname{lk}_{i,j}$, $\operatorname{wr}_X$ | `linking-number`. **앞 성분 X 가 위로 지나는** 교차점의 부호의 합. lk_{X,Y} = lk_{Y,X} 는 평면이거나 평면인 것과 동치일 때만(`linking-number-is-symmetric`). wr_X 는 X 의 **자기 교차점**의 부호의 합. 그래프의 연결도와 다르다 |
| 서로소인 합 | $D \sqcup D'$, $\iota : E_{D'} \to E_{D \sqcup D'}$ | `disjoint-union-of-diagrams`. 교차점의 집합이 서로소일 때만. ι(i, w) = (k + i, w). ι : ℝ → ℂ 와 다르다 |
| 연결합 | $D \#_{p,q} D'$, $\kappa$, $\kappa'$, $\bar p$, $\nu^{\#}$ | `connected-sum-of-diagrams`. **자리 p, q 를 생략하지 않는다**(결과가 달라진다. (7)). κ, κ′ 은 성분을 옮기는 함수, p̄ 는 교차점을 지운 뒤 p 가 든 변 |
| 폭스 색칠 | $\operatorname{Fox}_n(D)$ | `fox-coloring`. 변에 ℤ_n 의 원소를 준다. 조건 이름표 **(위 가닥)**, **(아래 가닥)** |
| 퀀들 | $(Q, \triangleleft)$, $\triangleleft^{-}$, $Q^-$ | `quandle`. **a ◁ b 는 b 아래를 지난 a.** 조건 이름표 **(제자리)**, **(되돌림)**, **(자기 분배)**. ◁ 는 정규부분군의 기호가 아니다. 지배 순서 ⊵ 와 다르다 |
| 퀀들의 예 | $\operatorname{Di}(A)$, $\operatorname{Conj}(G)$, $\operatorname{Alex}_t(M)$ | 같은 항목 (3)–(5). Di(A): 2b − a. **Conj(G): a ◁ b = b⁻¹ab** — 출처 Carter 의 한 예와 Boden 등의 켤레 방향과 반대이다. Alex_t(M): ta + (1 − t)b. "이면체 퀀들"은 이면체군 D_n 이 아니다(반사와의 관계는 `dihedral-homomorphisms-and-colorings` (1)) |
| 퀀들 색칠, 색칠의 맞대응 | $\operatorname{QC}_Q(D)$, $\Phi$, $\Phi_Q$ | `quandle-coloring`, `colorings-are-invariant`. Φ 는 퀀들마다 전단사 하나를 정하고 퀀들 준동형과 바꿀 수 있는 규칙이다 |
| 색칠 행렬, 색칠 가군 | $A_D$, $\mathbf{a}_c$, $\mathbf{b}_c$, $\operatorname{CM}(D)$, $u_D$, $s_D$ | `coloring-matrix-and-module`. **행이 변, 열이 조건**이고 CM(D) = Coker A_D. A_D 는 유리 표준형의 A_D 와 다르다. 계수기 기계의 CM_r(오토마타와 형식언어)와 다르다. |
| 다이어그램의 행렬식 | $\operatorname{dt}(D)$, $T_q$ | `determinant-of-a-link-diagram`. 0 이상인 정수. 행렬의 det 와 다른 기호를 쓴다. (7)의 T_q(q 는 홀수, 이름 0, …, q − 1)와 아래 T_n 은 이름만 다르다 — q = 5 에서 동형임은 `alexander-polynomial-examples` (3)의 증명이 보이고 일반 진술은 없다 |
| 다이어그램의 군 | $\operatorname{KG}(D)$, $\xi_D$, $\operatorname{st}(p)$ | `group-of-a-link-diagram`. ⟨E_D \| R_D⟩, ξ_D(p) 는 변 p 의 생성원. 정수론 3 의 전개 과정의 값 ξ_n 과 다르다. π₁ 을 쓰지 않는다 |
| 호 | $\operatorname{Arc}(D)$, $\mathsf{a}(p)$, $x_a$ | 같은 항목. **호**는 위로 지나며 이어진 변을 모은 것이고 군의 생성원은 호마다 하나로 줄어든다((3)). 원호, 호의 길이와 다르다 |
| 군의 아벨화 | $\operatorname{ab}_D$, $h_D$ | `abelianization-of-link-group`. ab_D : KG(D) → ℤ^ℓ(ℓ 은 성분의 수), h_D : KG(D) → ℤ |
| 관계 aᵖ = b^q 의 군 | $G_{p,q}$, $z$ | `two-generator-one-relator-torus-groups`. ⟨a, b \| aᵖ = b^q⟩, z = ā^p = b̄^q |
| 이면체군으로 가는 준동형 | $\theta_n$, $f_\lambda$, $H_\lambda$ | `dihedral-homomorphisms-and-colorings`(n ≥ 3). θ_n([k]) = r^k s. 체론 2 의 원분체의 θ_n, `artin-action-on-free-group` 의 θ_β 와 다르다. D_n 은 이면체군이고 다이어그램이 아니다 |
| 로랑 다항식환 | $R[t^{\pm 1}]$, $\operatorname{coef}_n(f)$, $P(t)$, $f(u)$, $f(t^m)$ | `laurent-polynomial-ring`. 형식적 대상이고 n 은 음수여도 된다. **u 는 가역원**일 때만 대입한다. 복소해석 2 의 로랑 급수와 다르다. 부정원은 t 또는 A(괄호와 존스 다항식) |
| 최고차수, 최저차수, 폭 | $\operatorname{maxdeg}$, $\operatorname{mindeg}$, $\operatorname{width}$ | 같은 항목 (7). **0 에는 정하지 않는다.** 폭 = 최고차수 − 최저차수 |
| 이어진 류의 개수 | $\operatorname{nc}(X; J)$ | `unoriented-diagram-and-smoothing` (1). J ⊆ X × X 로 이어진 류의 개수 |
| 방향을 잊은 다이어그램 | $U = (C, \alpha, k)$, $K_C = C \times \{0, 1, 2, 3\}$, $D^{\flat}$ | 같은 항목. K_C 의 원소는 **교차점의 끝**이고 α 는 끝을 짝짓는 대합. D^♭ = (C, α_D, k). 통과로 들어오고 나가는 끝은 in(p), out(p) |
| 상태, 풀기 | $s : C \to \{1, -1, 0\}$, $\lambda_v$, $\lvert sU \rvert$, $J_{U,s}$, $U_c^v$ | 같은 항목. **넓은 상태**는 0 을 허락하고 0 은 풀지 않고 그대로 지나간다. **상태**는 값이 1(**A-풀기**), −1(**B-풀기**)뿐이다. \|sU\| 는 원의 개수. 마르코프 연쇄의 상태와 다르다 |
| 방향대로 푼 것 | $D^{\parallel c}$ | 같은 항목. ε_c = 1 이면 A-풀기, −1 이면 B-풀기와 같다((5)(i)) |
| 카우프만 괄호 | $\langle D \rangle_{\mathrm K}$, $\delta = -A^2 - A^{-2}$, $e(s)$, $U^+$ | `kauffman-bracket`. **첨자 K 를 빼지 않는다**(생성한 부분군 ⟨S⟩, 내적과 겹친다). ⟨○⟩_K = 1 로 맞췄다. δ 는 8단원의 땋임 δ 와 다르다 |
| 존스 다항식 | $\mathsf{Jo}_D = (-A^3)^{-\operatorname{wr}(D)} \langle D \rangle_{\mathrm K}$ | `jones-polynomial`. **ℤ[A^{±1}] 의 원소로 적는다.** 문헌의 V_D(t) 는 A^{−4m} 을 t^m 으로 옮길 때만 말한다((2)) |
| 스켕 관계의 세 다이어그램 | $D_+$, $D_-$, $D_0$ | `skein-relation`. D₀ 은 방향대로 푼 것 |
| 이름 붙은 다이어그램 | $T_n$, $F$, $W$, $B$ | `jones-polynomial-examples`. T_n(n ≥ 1)은 두 가닥을 n 번 꼬아 닫은 것(T₂ 호프 연환, T₃ 오른손 세잎매듭), F 는 8자 매듭, W 는 화이트헤드 연환, B 는 보로메오 연환. **6–8단원이 이 이름을 그대로 인용한다.** 테일러 다항식 T_n^{x₀}f, 공정한 부호의 합 T_m 과 다르다(체비쇼프 다항식은 Cheb_n 이다) |
| 다이어그램의 면 | $\alpha_D$, $\rho_D$, $\varphi_D = \alpha_D \circ \rho_D$ | `faces-of-a-diagram`. ρ_D(c, i) = (c, i + 1). **면**은 φ_D 의 궤도. 그래프 이론 2 의 회전계 ρ 와 면 치환 φ_ρ 와 같은 방식이지만 다른 대상이다(그 항목은 단순그래프 전용이라 인용하지 않는다). 두 치환을 합성하는 차례도 저마다의 정의를 본다 |
| 모서리와 면 | $(c, i)$, $\operatorname{fa}(x)$, $\operatorname{fr}(p)$, $\operatorname{fl}(p)$ | 같은 항목. **교차점의 모서리** (c, i) 는 교차점의 끝과 같은 원소이고 면을 말할 때의 이름이다. fr(p), fl(p) 는 변 p 의 오른쪽·왼쪽 면 |
| 조각 | $\operatorname{pc}(D)$, $G_D$ | 같은 항목. **조각**은 교차점을 꼭짓점으로 하는 그래프 G_D 의 연결 성분이고 **교차점 없는 원은 세지 않는다.** G_D 는 랜덤워크와 전기회로망의 G_D(x, y) 와 다르다. 평면은 \|Orb(φ_D)\| = \|C\| + 2pc(D)(`planar-diagram`) |
| 면 번호 | $g$, $g_X$, $f$ | `face-numbering`. f(fr(p)) − f(fl(p)) = g(p) 이므로 g_X = 1 인 변에서는 **오른쪽이 1 크다.** g_X 는 X ⊆ Orb(ν) 의 통과에서 1, 나머지에서 0 |
| 쌍대 상태, 떨어진 부분의 수 | $-s$, $\operatorname{pc}(U)$, $\operatorname{sp}(U) = \operatorname{pc}(U) + k$ | `dual-states`. sp 는 교차점 없는 원까지 센다 |
| 양 끝 상태 | $s_A$, $s_B$, $s^{(c)}$ | `span-of-alternating-diagrams`. 모든 값이 1, −1 인 상태, c 에서만 바꾼 상태. (c) 는 도함수가 아니다 |
| 교차수 | $\lvert C_D \rvert$, $\operatorname{cr}(D)$ | `crossing-number-of-alternating-diagrams`. **D 와 동치인 다이어그램 전체(평면이 아닌 것까지)에서의 최솟값** |
| 소행렬식 아이디얼의 확장 | $\mathfrak{d}_k(A)$ ($k \in \mathbb{Z}$) | `minor-ideals-over-a-domain`. 가군 강의의 𝔡_k 를 **k ≤ 0 이면 전체 환**으로 넓혔다. 그 강의의 전치·열 연산은 유클리드 정역에서만이고 여기서는 정역에서이다 |
| 알렉산더 행렬, 알렉산더 가군 | $\mathsf{M}_D$, $\mathbf{d}_c$, $\operatorname{AM}(D)$, $v_D$, $\mathsf{M}_D(u)$ | `alexander-matrix`. ℤ[t^{±1}] 위의 행렬이고 A_D 처럼 행이 변, 열이 조건. 힐베르트 공간 강의의 곱셈 작용소 𝖬_a 와 다르다 |
| 알렉산더 아이디얼 | $\mathfrak{f}_j(D) = \mathfrak{d}_{\lvert E_D \rvert - j}(\mathsf{M}_D)$ | `alexander-ideal-is-invariant`. **𝔣₁(D) 가 알렉산더 아이디얼**이고 모든 다이어그램에 정한다 |
| 알렉산더 다항식 | $\mathsf{Al}_D$ | `alexander-polynomial`. **평면 다이어그램에만 정한다.** 𝔣₁(D) 의 생성원 가운데 0 이거나, 최저차수가 0 이고 최고차계수가 양수인 것. 문헌의 Δ_D 를 쓰지 않는다(판별식). 𝖠𝗅_D 와 𝖠𝗅_{D⁻} 가 언제나 같은지는 증명하지 않았다 |
| 땋임군 | $\mathfrak{B}_n$, $\sigma_i$, $\operatorname{es}$, $\operatorname{perm}$, $\operatorname{rev}$ | `braid-group`. n ≥ 1. σ_i 는 자연 준동형 𝔅_n → 𝔅_m 에서도 같은 글자((7)). perm(β) 의 곱은 치환의 합성. **rev(β)** 는 생성원을 거꾸로 곱하는 것이고 랜덤워크·마르코프 강의의 경로를 거꾸로 읽는 rev 와 다르다. 단어를 뒤집는 rev(w)(오토마타와 형식언어)와도 다르다. 반사군과 콕세터 군의 **땋임 관계**는 m(i, j)개씩의 번갈은 곱의 등식이고 생성원의 제곱이 1 이다. 그 강의의 σ_i 는 기하 표현의 반사이다 |
| 차례로 곱한 땋임 | $\delta = \sigma_1 \sigma_2 \cdots \sigma_{n-1}$ | 같은 항목 (9), `artin-action-on-free-group` (8). 괄호의 δ 와 다르다 |
| 땋임군의 작용 | $A_i$, $g \cdot \beta$, $\theta_\beta$, $P_\beta$ | `artin-action-on-free-group`. **g·β 는 오른쪽에 적고 왼쪽 글자부터 차례로** 바꾼다: g·(βγ) = (g·β)·γ. θ_{βγ} = θ_β ∘ θ_γ. "오른쪽 작용"이라는 말은 정의하지 않는다. P_β 는 표시가 정하는 군 |
| 땋임 낱말 | $\mathbf{b}$, $\beta(\mathbf{b})$ | `closure-of-a-braid-word`. 낱말은 기호의 열이고(σ₁σ₁⁻¹ 은 길이가 2) β(𝐛) 는 그것을 𝔅_n 에서 셈한 땋임이다 |
| 자리와 닫힘 | $\mathsf{en}(p)$, $\mathsf{ex}(p)$, $k_{\mathbf{b}}$, $N_{\mathbf{b}}$, $\operatorname{clos}(\mathbf{b})$ | 같은 항목. 통과가 들어오고 나가는 자리, 아무도 쓰지 않는 자리의 개수, 한 칸 내려가는 치환, 닫힘. **몇 가닥 낱말로 보는지에 따라 닫힘이 달라진다.** 폐포(closure)와 다르다 |
| 닫힌 땋임의 색 | $\mathsf{top}(j)$, $A_{\mathbf{b}}$ | `group-of-a-closed-braid`. 맨 위 j 번째 자리를 지나는 변. 단체 호몰로지 2 의 꼭대기 단체 top(s) 와 글꼴도 뜻도 다르다 |
| 버라우 행렬 | $B_i$, $\psi_t$ | 같은 항목 (4). ψ_t : 𝔅_n → GL_n(R). 열벡터에 셈하는 것은 rev(β) 의 행렬이다((4)(ii)) |
| 토러스 연환 | $\mathsf{TK}_{p,q}$ | `torus-knots`. **p 가닥에서 σ₁⋯σ_{p−1} 을 q 번** 되풀이한 낱말의 닫힘. gcd(p, q) = 1 이면 토러스 매듭. 𝖳𝖪_{p,q} ∼ 𝖳𝖪_{q,p} 는 (3, 2) 에서만 증명했고 일반으로는 군이 동형이라는 것까지이다. 원환면 위의 곡선으로 하는 정의와의 일치는 증명하지 않는다 |

- **항목 안에서만 쓰는 이름**: `link-group-examples` 의 T, F, H, V, V_H, V′, W₁, W₂(여기의 T 는 세잎매듭, W₁, W₂ 는 연결합이다. `jones-polynomial-examples` 의 W 와 다르다); `linking-number-examples` 의 H, V, K, L; `trefoil-group` 의 T, x, y, ρ; `tricoloring-examples` 의 λ_{x,d}; `kauffman-bracket` (3)의 F(규칙); `minor-ideals-over-a-domain` 의 정역 D; `markov-moves-give-equivalence` (5)의 J_n.

## 용어

- **연환**(link)과 **매듭 다이어그램**(`link-diagram`): 연환 다이어그램 가운데 성분이 하나인 것이 매듭 다이어그램이다. 연환을 "고리"라 하지 않는다. "고리"는 `writhe` (5)의 "고리 붙이기"에만 쓴다. **자명한 매듭 다이어그램**(`equivalence-of-link-diagrams`)은 ○ 와 동치인 것이다.
- **성분**은 다이어그램의 성분이고 그래프의 연결 성분, 위상공간의 연결 성분과 다르다. 그래프의 연결 성분에 해당하는 것은 **조각**(`faces-of-a-diagram`)이다.
- **불변량의 뜻**(`invariant-of-diagrams`): 여기서는 "D ∼ E 이면 F(D) = F(E) 인 규칙"이다. 군처럼 동형까지만 정해지는 것은 "동치이면 동형"으로 따로 진술한다. 군의 셈 불변량, 이차형식의 하세 불변량, 동역학계의 불변집합과 구별한다.
- **R1 을 쓰지 않는 동치**(`writhe` (3), `bracket-under-moves` (4)): 꼬임수와 괄호는 여기서만 바뀌지 않는다. "틀을 갖춘 매듭"이라 부르지 않는다.
- **자명한 색칠**은 모든 변의 색이 같은 것이고, **성분마다 한 색**인 것과 다르다. 그래프의 색칠과 관계없다. **자명한 퀀들**은 a ◁ b = a 인 것이다.
- **교대 다이어그램**(`span-of-alternating-diagrams`)은 다음 통과의 위아래가 늘 바뀌는 것이다. 교대군·교대형식·교대 정리와 다르다. **줄인 다이어그램**은 교차점마다 마주 보는 모서리가 다른 면에 드는 것(fa(c, 0) ≠ fa(c, 2), fa(c, 1) ≠ fa(c, 3))이다. 출처가 nugatory crossing 이 없다고 하는 것과 같다는 것은 증명하지 않는다. "기약"이라 하지 않으며 줄인 낱말, 줄인 그뢰브너 기저와 다르다.
- **A-적합, B-적합, 적합**(같은 항목): s_A, s_B 에서 어느 교차점 하나를 바꾸어도 원의 개수가 **줄어든다**는 조건이다(둘 다이면 적합).
- **지수 합의 두 뜻**: 땋임의 es(β)(`braid-group` (3))와 자유군과 피복 공간 `abelianization-of-a-presentation` (1)의 낱말의 지수 합 α_S(g).
- **안정화**(`markov-moves-give-equivalence` (4))는 가닥을 하나 늘리고 σ_n^{±1} 을 붙이는 것이다. 안정자, 평형점의 안정과 다르다.
- **거울상**은 부호만 바꾼 D⁻ 이다. 땋임에서 모든 글자를 뒤집은 낱말의 닫힘은 거울상이 아니라 **D^×** 이다(`closure-of-a-braid-word` (4)(i)).
- "예"로 부르는 세잎매듭은 언제나 **오른손 세잎매듭** O1+ U2+ O3+ U1+ O2+ U3+(`link-diagram-examples`)이다.
- 볼록다포체와 격자점 세기(`convex-polytopes-and-lattice-points.md`)와 겹치는 것: 변수가 하나인 𝒜_1 은 ℤ[t^{±1}] 과 동형이다(`lattice-point-series-of-cones` (4)).
- 가군 2(`modules-2.md`)와 겹치는 것: 알렉산더 아이디얼과 그 강의의 **피팅 아이디얼** Fitt_j(`fitting-ideals`)는 둘 다 행(생성원)의 개수에서 센 𝔡_{m−j} 이다. 그 강의의 자기준동형의 행렬식 det f 는 다이어그램의 행렬식과 다르다.
- 계산 복잡도 입문(`computational-complexity-intro.md`)과 겹치는 것: 3COL(`three-coloring-is-np-complete`)은 그래프의 꼭짓점의 올바른 3-색칠이고 폭스 색칠과 다르다.
- 미분위상 입문(`differential-topology-intro.md`)과 겹치는 것: 법 2 감음수 W₂(f, z)(`mod-2-winding-number`)와 `link-group-examples` 의 연결합 W₂, 원소의 개수 #A 와 연결합 #_{p,q} 는 글자만 같다.

## 증명되어 번호로 인용하는 것

매듭 이론 입문 1단원(다이어그램과 움직임)에서 증명되어 번호로 인용하는 것: `link-diagram`의 (1)–(4) (**통과**·**성분**·**코드**·**동형**. (1) 개수 (2) 코드가 다이어그램을 정한다 (3)(i) 동형은 동치관계 (ii) 성분을 옮긴다 (4) 교차점이 없는 것은 k 마다 하나), `link-diagram-examples`의 (1)–(4) (세잎매듭·8자 매듭·호프 연환·가상 세잎매듭·가상 호프 연환. (1) 다이어그램이다 (2) 성분 (3) 어느 둘도 동형이 아니다 (4) 두 성분 맞바꾸기), `deleting-passes`의 (1)–(4) ((1) 성분의 수 (2) 두 번 지우기 (3) 동형 (4) 덩어리 표시 (i) 있다 (ii) 다이어그램을 정한다 (iii) 지우기 (iv) 통과를 옮기기), `reidemeister-moves`의 (1)–(4) ((1) 성분의 수 (2) R3 의 역 (3) 꼴은 16가지 (4) 동형), `equivalence-of-link-diagrams`의 (1)–(4) ((1) 동치관계의 세 성질 (2) 성분의 수 (3) 교차점이 없는 두 다이어그램 (4) 교차점이 하나 이하인 매듭은 자명하다), `reducing-the-third-move`의 (1)(2) ((1) R3 을 이름 바꾸기·R2·R3⁺ 로 쓰기 (2) 동치의 판정), `mirror-reverse-crossing-change`의 (1)–(4) ((1) 되풀이와 차례 (i)–(iv) (2) 움직임 (3) 동치 (4) 자명한 매듭), `invariant-of-diagrams`의 (1)–(4) ((1) 확인할 네 가지 (i) 동형 (ii) R1 (iii) R2 (iv) 꼴 (1, 1, 1; 1, 1, 1) 의 R3 (2) 판정 (3)(i)(ii) 새 불변량 만들기 (4) 성분의 수는 불변량, 교차점의 수는 아니다).

매듭 이론 입문 2단원(꼬임수와 연결수, 연결합)에서 증명되어 번호로 인용하는 것: `components-and-moves`의 (1)–(4) ((1) 분할 (2) 걸음마다 따라가는 대응이 있다 (i) 동형 (ii) 지우기 (iii) R3 (3) D ∼ E ⇔ 따라가는 대응이 있다 (4) 성분에 붙은 양의 판정), `writhe`의 (1)–(5) ((1) 부호 세기 (2)(i) 동형 (ii) 지우기 (iii) 움직임 (3) R1 을 쓰지 않는 동치 (4) 세 조작 (5)(i) 고리 붙이기 (ii) 모든 정수가 나온다), `linking-number`의 (1)–(5) ((1) 기본 (2)(i)(ii) 따라가는 대응에서 그대로 (3) 판정 (i)–(iv) (4) 꼬임수의 분해 (5) 세 조작 (i)–(iii)), `linking-number-examples`의 (1)–(4) ((1) 호프 연환 (2) 가상 호프 연환 (i)–(iii) (3) 모든 순서쌍 (a, b) 가 나온다 (4) 성분이 셋), `disjoint-union-of-diagrams`의 (1)–(5) ((1) 성분 (2) 이름과 차례 (i)–(iii) (3) 움직임과 동치 (i)–(iii) (4) 꼬임수와 연결수 (5) 세 조작), `connected-sum-of-diagrams`의 (1)–(7) ((1)(i)(ii) 성분 (2)(i) ○ 와의 합 (ii) 차례 (iii) 이름 (3) 꼬임수와 연결수 (4) 세 조작 (5) 한쪽에서 교차점 지우기 (6) p 를 쓰지 않는 움직임 (7) 잇는 성분에 따라 달라진다).

매듭 이론 입문 3단원(색칠과 행렬식, 퀀들)에서 증명되어 번호로 인용하는 것: `fox-coloring`의 (1)–(6) ((1) 부분군 (2) 개수는 n 의 배수 (3) 교차점이 없을 때 (4) n = 1, 2 (5) n = 3 (6) 거울상과 뒤집기), `quandle`의 (1)–(7) ((1) 역연산 (i)–(iii) (2) 작은 예 (3) Di(A) (4) Conj(G) (5) Alex_t(M) (6) 부분 퀀들 (7) 준동형 (i)–(iv)), `quandle-coloring`의 (1)–(8) ((1) 상수 색칠 (2) 준동형으로 옮기기 (3) 교차점이 없을 때와 원소가 하나일 때 (4) 폭스 색칠 = Di(ℤ_n)-색칠 (5) 자명한 퀀들 (6) 켤레 퀀들 (7) 알렉산더 퀀들 (8) 거울상과 뒤집기), `colorings-are-invariant`의 (1)–(5) ((1) **색칠의 맞대응이 있다** (2) |QC_Q(D)| 는 불변량 (3) |Fox_n(D)| 는 불변량 (4) 상수 색칠은 상수 색칠로 (5) 알렉산더 퀀들이면 R-동형), `tricoloring-examples`의 (1)–(6) ((1) 색칠 전체 (2) 개수 n·gcd(n, q) (3) 자명하지 않은 색칠이 있을 때 (4) 견줄 값 (5) 동치가 아닌 것 (i)–(v) (6) 가르지 못하는 것), `coloring-matrix-and-module`의 (1)–(9) ((1) 보편 성질 (2) 판정 (3) 불변 (4) s_D (5) CM(D) 의 꼴 𝒵(d₁, …, d_s; r), r ≥ 1 (6) 스미스 표준형에서 읽기 (7) 예 (8) 색칠의 수 (9) 거울상과 뒤집기), `determinant-of-a-link-diagram`의 (1)–(7) ((1) 불변량 (2) 행렬에서 셈하기 (i)–(iv) (3) 값 3, 5, 2, 1, 2 (4) 0 일 때 (5) 홀수 ⇔ 매듭 (6) 거울상과 뒤집기 (7) 모든 양의 홀수), `determinant-detects-colorings`의 (1)–(6) ((1) gcd(n, dt(D)) > 1 (2) 소수 (3) dt(D) = 1 의 동치 조건 (ㄱ)–(ㄷ) (4) 개수의 범위 (5) 색칠의 수가 행렬식을 정한다 (6) 거꾸로는 아니다).

매듭 이론 입문 4단원(매듭군)에서 증명되어 번호로 인용하는 것: `group-of-a-link-diagram`의 (1)–(7) ((1) **보편 성질**: 준동형 ↔ Conj(G)-색칠 (2) 판정 (3) 호마다 생성원 하나 (i)–(iii) (4) 같은 성분의 변은 켤레 (5) 교차점이 없으면 자유군 (6) 서로소인 합은 자유곱 (7) 표시 읽기), `group-is-invariant`의 (1)–(4) ((1) 동치이면 동형 (2)(i) 동형이 아니면 동치가 아니다 (ii) 유한군으로 가는 준동형의 개수 (3)(i) 거울상 (ii) 뒤집기 (4) D^× 의 군), `abelianization-of-link-group`의 (1)–(6) ((1) ab_D (2) 아벨화 ≅ ℤ^ℓ (3) h_D (4) 위수가 무한하고 켤레 ⇔ 같은 성분 (5) 성분의 수 (6) 아벨군인 경우), `two-generator-one-relator-torus-groups`의 (1)–(7) ((1) 중심의 원소 z (2) p = 1 또는 q = 1 (3) ⟨z⟩ 로 나누면 ℤ_p ⨿ ℤ_q (4) 중심 (5) 구별 (i)–(iii) (6) 아벨화 (7) xyx = yxy 꼴), `trefoil-group`의 (1)–(5) ((1) ⟨x, y | xyx = yxy⟩ (2) G_{2,3} (3) 중심과 모듈러 군 (4) 자명하지 않다 (5) SL₂(ℤ) 로 보내기), `dihedral-homomorphisms-and-colorings`의 (1)–(4) ((1) 반사의 퀀들 (2) 색칠 ↔ 준동형 (3) 상 (i)–(iii) (4) 매듭일 때 (i)–(iii)), `link-group-examples`의 (1)–(5) ((1) 8자 매듭의 표시 (2) 세 군이 다르다 (3) 가상 세잎매듭의 군은 ℤ (4) 호프 연환과 가상 호프 연환 (5) 연결합 (i)–(iv)).

매듭 이론 입문 5단원(카우프만 괄호와 존스 다항식)에서 증명되어 번호로 인용하는 것: `laurent-polynomial-ring`의 (1)–(10) ((1) 환 (2) 상수 (3) t^m (4) 다항식환 R[X] 를 품는다 (i)–(iii) (5) 보편 성질과 대입 (i)(ii) (6) f(t^m) (i)–(iii) (7) 최고차수·최저차수·폭 (i)–(v) (8)(i) 정역 (ii) 가역원 (9) 분수체 안의 부분환 (10) ℤ[t^{±1}] 은 주 아이디얼 정역이 아니다), `unoriented-diagram-and-smoothing`의 (1)–(6) ((1) 이어진 류 (i)–(iv) (2) 하나씩 풀어서 세기 (3) 한 교차점에서만 바꾸기 (4) 변으로 세기 (5) 지우기와 방향대로 풀기 (i)–(iii) (6) 이름과 세 조작 (i)–(iii)), `kauffman-bracket`의 (1)–(6) ((1) 원 (2) 교차점 하나 풀기 (3) 세 규칙이 괄호를 정한다 (i)–(iii) (4) 지수의 짝홀 (5) A = 1 의 값 (6) 이름과 세 조작), `bracket-under-moves`의 (1)–(4) ((1) R1 의 인수 (2) R2 (3) R3(16가지 꼴 모두) (4) R1 을 쓰지 않는 동치), `jones-polynomial`의 (1)–(4) ((1) 불변량 (2) 지수는 짝수이고 V_D 와의 관계 (3) 교차점 없는 원 (4) 괄호와 견주기, 0 이 아니다), `skein-relation`의 (1)–(4) ((1) 어느 쪽에서 풀어도 같다 (2) 괄호의 관계식 (3) **스켕 관계** (4) 하나를 나머지로 적기), `jones-polynomial-properties`의 (1)–(4) ((1) 세 조작 (i)–(iii) (2) 서로소인 합 (3) 연결합 (4) 계수의 합 (−2)^{n−1}), `jones-polynomial-examples`의 (1)–(5) ((1) T_n 의 값 (2) 어느 둘도 동치가 아니다 (3) F (4) W (5) B).

매듭 이론 입문 6단원(평면 다이어그램과 교차수)에서 증명되어 번호로 인용하는 것: `faces-of-a-diagram`의 (1)–(6) ((1) 면 치환 (2) 변의 두 쪽 (3) 교차점의 둘레 (4) 조각과 면 (i)–(iii) (5) 동형 (6) 세 조작), `planar-diagram`의 (1)–(4) ((1) 교차점이 없으면 평면 (2) 이름과 세 조작 (3) 교차점이 하나일 때 (4) 다섯 예의 면의 개수), `face-numbering`의 (1)–(5) ((1) 있으면 교차점마다 보존된다 (2) 조각마다 상수만큼의 차이 (3) 모든 다이어그램에서 면의 개수 ≤ |C| + 2pc(D) (4) **평면 ⇔ 보존되는 함수마다 면 번호가 있다** (5) 교차점을 지날 때 (i)–(iii)), `linking-number-is-symmetric`의 (1)–(3) ((1) 평면이면 대칭 (2) 두 성분 사이의 교차점 (i)–(iii) (3) 평면인 것과 동치일 때), `dual-states`의 (1)–(5) ((1) sp (2) 아래 한계 sp(U) (3) |sU| + |(−s)U| ≤ |C| + 2sp(U) (4) 두 상태의 차 (5) 등호일 때), `span-of-alternating-diagrams`의 (1)–(5) ((1)(i)(ii) 끝 차수 (2) 폭의 위 한계 (3) 교대 다이어그램의 두 상태 (i)–(iii) (4) 교대이면 줄인 것 ⇔ 적합 (5) 평면이고 줄인 교대이면 폭 4|C| + 4(sp(D) − 1)), `crossing-number-of-alternating-diagrams`의 (1)–(5) ((1)(i)(ii) 기본 (2) 평면 교대이면 sp(E) ≤ sp(D) (3) **평면이고 줄인 교대이면 cr(D) = |C_D|** (4) 따름 (5) 예 (i) T_n (ii) F, W, B 는 4, 5, 6).

매듭 이론 입문 7단원(알렉산더 다항식)에서 증명되어 번호로 인용하는 것: `minor-ideals-over-a-domain`의 (1)–(7) ((1) det Mᵀ = det M(정역) (2) 행의 결합 (i)–(iii) (3) 전치와 열의 결합 (4) 바뀌지 않는 경우 (i)–(v) (5) 행과 열을 하나씩 더하기 (6) 열의 개수에서 세기 (7) 행과 열이 관계를 갖는 정사각행렬), `alexander-matrix`의 (1)–(5) ((1) 보편 성질 (2) 판정 (3) 열의 합은 0 (4)(i) t = −1 은 색칠 행렬 (ii) t = 1 (5) 거울상과 뒤집기), `alexander-ideal-is-invariant`의 (1)–(6) ((1) 행렬의 두 사실 (i) 동형인 여핵 (ii) 전사 환 준동형 (2) **불변** (3)(i)(ii) 포함과 끝 (4) 교차점 없는 원 (5) 다른 제시에서 읽기 (6) 거울상과 뒤집기), `alexander-polynomial`의 (1)–(5) ((1) 면 번호가 주는 열의 관계 (2) 주 아이디얼 (3) 하나로 정해진다 (4) 불변(도중에 평면이 아니어도 된다) (5) 교차점 없는 원), `alexander-polynomial-properties`의 (1)–(8) ((1) t = 1 (2) t = −1 은 dt(D) (3) 평면 매듭이면 0 이 아니다 (4) 거울상과 뒤집기 (5) 서로소인 합은 0 (6) 평면의 연결합은 평면 (7) **곱셈성** (8) 평면이 아니면 깨지는 예), `alexander-polynomial-examples`의 (1)–(6) ((1) T_n (2) F 는 t² − 3t + 1 (3) T₅ 와 F (4) 연결합 (5) 가르지 못하는 T_n 과 T_n⁻ (6) 평면이 아닌 두 예).

매듭 이론 입문 8단원(땋임과 토러스 매듭)에서 증명되어 번호로 인용하는 것: `braid-group`의 (1)–(9) ((1) 보편 성질 (2) 가닥이 적은 경우 (i)–(iii) (3) 지수 합 (4) 치환 (5) 생성원은 서로 켤레 (6) n ≥ 3 이면 아벨군이 아니다 (7) 가닥 더하기 (8)(i)(ii) 두 자기동형과 rev (9) δ (i)–(iii)), `artin-action-on-free-group`의 (1)–(8) ((1) 땋임 관계 (2) g·β (3) 준동형 (4) 보존되는 것 (5) 치환과 켤레 (6) θ_β (i)–(iv) (7) P_β (i)–(iv) (8) δ 의 작용 (i)–(iii)), `closure-of-a-braid-word`의 (1)–(6) ((1) 다음 통과 (2) 성분의 수와 꼬임수 (3) 돌리기 (4)(i) D^× (ii) D^𝗋 (5) 조각과 면, 언제나 평면 (6) 예 (i) T_m (ii) F (iii) W, B), `markov-moves-give-equivalence`의 (1)–(5) ((1) 낱말을 고치기 (i)–(iii) (2) 같은 땋임 (3) 켤레 (4) **안정화** (5) 불변량이 주는 함수), `group-of-a-closed-braid`의 (1)–(4) ((1)(i)(ii) 색의 열 (2) 색칠은 맨 위의 색으로 정해진다 (3) KG(clos(𝐛)) ≅ P_β (4) 버라우 행렬 (i)–(iii)), `torus-knots`의 (1)–(6) ((1) 모양 (2) p = 1 또는 q = 1 이면 자명 (3) 𝖳𝖪_{2,m} = T_m (4) 군은 G_{p,q} (5) 분류 (i)(ii) (6) 두 수의 차례).
