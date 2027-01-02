# 리 대수와 근계 (`lie-algebras-and-root-systems`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`. 리 대수·표현·𝔰𝔩₂(ℂ) 의 H, X, Y 의 정의는 `matrix-groups-and-lie-algebras.md` 에 있다.

## 강의 전체에서 지킨 것

- 9단원 61항목, 모두 `lie-groups`(정의 15, 보조정리 5, 정리 41). **받아들이는 사실을 새로 두지 않았고 선택 공리(가산·의존 선택 포함)를 쓰지 않았다.**
- **기저체**: 1단원과 2단원 앞의 다섯(`engel-theorem` 까지)은 아무 체 F(표수 2 포함), 그 뒤의 리 대수는 ℂ 위에서만. 근계(6·7단원)는 유한차원 **실내적공간** E 안에 있고 1–5단원에 기대지 않는다. 둘은 8단원의 `root-system-of-a-semisimple-lie-algebra` 에서 만난다.
- **차원**: 1단원과 `solvable-lie-algebra`, `nilpotent-lie-algebra` 는 가정이 없다. 근기, 킬링 형식, 반단순은 유한차원에서만 정한다.
- **경계**: {0} 은 가해이고 멱영이고 **반단순이지만 단순이 아니다**. ∅ 는 {0_E} 안의 계수 0 인 근계이고 **기약이 아니다**. 그래서 "L 은 단순 ⇔ Φ 는 기약"이 L = {0} 에서도 맞다. 카르탕 행렬과 딘킨 도형은 Φ ≠ ∅ 에만 정한다.
- ℝ ⊆ ℂ 로 보지 않는다. 정수·실수를 복소수 자리에 쓰면 `complex-field` (3)의 약속이다. 복소수 z = ι(x) 를 "z 의 **값은 실수 x** 이다"라 한다(`root-system-of-a-semisimple-lie-algebra`).
- 앞 강의의 "낱글자 𝔤, 𝔥 를 쓰지 않는다"를 1–8단원이 지킨다. 9단원만 근계에서 만든 리 대수를 𝔤 로 쓴다. 앞 강의가 쓰지 않는 e^A 도 `automorphisms-from-nilpotent-elements` (4)에서 **멱영행렬**의 유한 합으로만 쓴다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 부분공간의 괄호 | $[U, W]$ | `ideals-and-centralizers-in-a-lie-algebra`. [u, w] 들의 **유한 합 전체**. 원소의 괄호 [x, y] 는 원소이다 |
| 중심, 중심화, 정규화 | $Z(L)$, $C_L(S)$, $C_L(y)$, $N_L(M)$ | 같은 항목. S 는 부분집합, M 은 부분공간. 군의 Z(G), C_G(a), N_G(H) 와 같은 글자이고 여기서는 리 괄호로 정한다 |
| 생성하는 부분 리 대수, 되풀이한 괄호 | (기호 없음) | 같은 항목. s₁, …, s_k 의 것은 **오른쪽부터**: [s₁, [s₂, [s₃, …]]]. k = 1 이면 s₁ |
| 몫, 직합 | $L/I$, $\pi_I$, $\bigoplus L_k$ | `quotient-lie-algebra`, `direct-sum-of-lie-algebras`. **아이디얼의 직합** = 아이디얼들의 내부 직합. "부분공간의 내부 직합"과 구별한다(근 공간 분해는 뒤의 것) |
| 미분 | $\operatorname{Der}(L)$ | `derivation-of-a-lie-algebra`. 함수의 미분이 아니다. ad(x) 가 **내부 미분** |
| 도함수열 | $L^{(k)}$ | `solvable-lie-algebra`. **k ≥ 0**, L^{(0)} = L. 거듭제곱이 아니다. 군의 유도열 G^{(k)} 와 같은 모양 |
| 내림 중심열 | $L^{[k]}$ | `nilpotent-lie-algebra`. **k ≥ 1**, L^{[1]} = L, L^{[k+1]} = [L, L^{[k]}]. 군의 하강 중심열 Lc_k(G) 는 0 부터 센다 |
| 위삼각, 순위삼각행렬 전체 | $\mathfrak{b}_n(F)$, $\mathfrak{n}_n(F)$, $W_r$ | `triangular-matrix-lie-algebras`. W_r 는 k < j + r 이면 a_{j,k} = 0 인 행렬 전체(항목 안) |
| 공통 고유공간 | $V_\lambda$ | `invariance-lemma-for-lie-ideals`(아이디얼 I 의 함수 λ), `commuting-diagonalizable-maps-over-c` (3)(λ ∈ H^∨) |
| 근기 | $\operatorname{Rad} L$ | `radical-of-a-lie-algebra`. 가장 큰 가해 아이디얼. **환의 아이디얼의 근기 rad I**(그뢰브너 기저)와 다르다 |
| 대각합 형식, 킬링 형식 | $b_\sigma$, $\operatorname{Kil}_L$ | `invariant-forms-and-the-killing-form`. b_σ(x, y) = tr(σ(x) ∘ σ(y)), Kil_L = b_ad |
| 직교여공간 | $W^\perp$ | 같은 항목. **대칭 쌍선형 범함수 b 에 관한 것**이고 W ∩ W^⊥ 이 {0} 이 아닐 수 있다. 내적의 직교 여공간과 같은 글자이고, 이차형식 강의의 Orth_q(W) 와 같은 뜻이다. 따로 말이 없으면 b = Kil_L |
| 대각화 가능 부분, 멱영 부분 | $S$, $N$, $G_\lambda(T)$ | `jordan-chevalley-decomposition-over-c`. T = S + N. G_λ(T) = Ker(T − λi_V)^{dim V}. 선형대수 4 의 (D, N) 은 실수 위의 것이고 유일성이 없다 |
| 추상 조르당 분해 | $x_s$, $x_n$ | `derivations-and-jordan-decomposition-in-semisimple-lie-algebras` (3). **L 이 반단순일 때만** |
| 표현의 몫, 쌍대, 선형사상 공간 | $\sigma_{V/U}$, $\sigma^\vee$, $L(\sigma, \tau)$ | `constructions-of-lie-algebra-representations`. σ^∨(x) = **−σ(x)^∨**, L(σ, τ)(x)(T) = τ(x) ∘ T − T ∘ σ(x). 유한군의 ρ^∨, L(ρ, ρ′) 와 식이 다르다. 낱글자 L(리 대수)과 L(V, W) 는 다른 것이다 |
| 불변 벡터 | $V^L$ | 같은 항목. **σ(x)v = 0** 인 v 전체(군에서는 ρ(g)v = v) |
| 불변 형식이 주는 사상 | $\beta_b$ | 같은 항목 (5). L → L^∨, x ↦ b(x, ·) |
| 카시미르 사상 | $\operatorname{Cas}_\sigma(\tau)$, $\operatorname{Cas}_\sigma$, $a^i$ | `casimir-map-of-a-representation`. Σ τ(a_i) ∘ τ(a^i), Cas_σ = Cas_σ(σ). a_i 는 (Ker σ)^⊥ 의 기저, a^i 는 **b_σ-쌍대기저**(위첨자, 거듭제곱이 아니다). L 의 원소가 아니라 표현마다의 사상이다 |
| H 의 고유공간 | $V_{(j)}$ | `decomposition-of-sl2-representations`. σ(H)v = jv, j 는 정수. 𝒱_m 은 앞 강의의 표준 모형 |
| 극대 토랄 부분대수 | $\mathfrak{t}$, $T$ | `toral-subalgebra`. T 는 아무 토랄 부분대수. 평면의 위상의 그림 𝔱 와 다르다 |
| 동시 고유공간, 근 공간 | $L_\lambda$, $L_\alpha$ | `toral-subalgebra`, `root-space-decomposition`. 𝔱 에 따라 달라진다. L_0 = 𝔱 |
| 근의 집합 | $\Phi$ | `root-space-decomposition`(𝔱^∨ 의 부분집합), `root-system`(E 의 부분집합). **이 강의에서 Φ 는 늘 근의 집합이다**(표준정규 누적함수 Φ(x), 퍼텐셜, Φ_rot, 원분다항식 Φ_n 이 아니다) |
| 𝔱^∨ 위의 형식 | $(\lambda, \mu)$, $t_\lambda$ | `root-space-decomposition` (5). λ(h) = Kil_L(t_λ, h), (λ, μ) = Kil_L(t_λ, t_μ). **순서쌍이 아니라 복소수이다** |
| E 위의 내적 | $\langle \lambda, \mu \rangle$, $E = \operatorname{span}_{\mathbb{R}} \Phi$ | `root-system-of-a-semisimple-lie-algebra` (3). (λ, μ) 의 값인 실수. λ, μ ∈ E 일 때만 |
| sl₂-삼중 | $h_\alpha$, $e_\alpha$, $f_\alpha$, $S_\alpha$ | `sl2-triple-of-a-root`: h_α = 2t_α/(α, α). `root-spaces-are-one-dimensional` (4): S_α = L_α + span(h_α) + L_{−α}. H ↦ h_α, X ↦ e_α, Y ↦ f_α |
| 근계의 정수, 반사 | $n(v, \alpha)$, $s_\alpha$, $s_i$ | `root-system`. n(v, α) = 2⟨v, α⟩/⟨α, α⟩, **v 에 대해서만 선형**. Etingof 의 n_{αβ} 는 n(β, α). s_i = s_{α_i}. 반사군과 콕세터 군은 같은 s_α 를 쓰고, 콕세터 군의 원소인 근의 반사 s_β 도 같은 글자로 쓴다 |
| 쌍대근, 쌍대 근계 | $\alpha^\vee$, $\Phi^\vee$ | 같은 항목 (7). **E 의 원소** 2α/⟨α, α⟩ 이고 범함수가 아니다. 리 대수에서 t_{α^∨} = h_α |
| 밑, 양근, 음근 | $\Delta$, $\Phi^+$, $\Phi^-$, $\Phi^+_\Delta$, $\Phi^+(t)$, $\Delta(t)$ | `base-of-a-root-system`. 최대 차수 Δ(G) 와 다르다. t ∈ E 는 Φ-정칙인 벡터. 반사군과 콕세터 군의 단순계 Δ 는 계수가 실수인 것이고, 근계이면 밑과 같다 |
| 높이, 양근의 합의 절반 | $\operatorname{ht}(\beta)$, $\rho$ | `simple-reflections-and-height`. **근의 높이**는 계수의 합. ρ 는 표현 (V, ρ) 가 아니다. 유리수·타원곡선의 높이 H 와 다르다. 오토마타와 형식언어의 유도 나무의 높이 ht(t)와 같은 기호이고 다른 뜻이다. 가환대수 입문(`commutative-algebra-intro.md`)의 소 아이디얼의 높이 ht P 와도 다르다. |
| 바일 군, 길이, 가장 긴 원소 | $W(\Phi)$, $\operatorname{len}(w)$, $w_0$ | `weyl-group-of-a-root-system`, `weyl-group-acts-simply-transitively`. W 뒤의 (Φ) 를 생략하지 않는다. 기호열의 길이 len(s) 와 같은 이름. 반사군과 콕세터 군의 W(Φ), len, w₀ 는 근계이면 이것과 같다(`coxeter-presentation-of-a-finite-reflection-group` (5)). 그 강의의 W(M) 은 콕세터 행렬 M 의 군이다 |
| 가장 높은 근 | $\theta$, $m_i$ | `irreducible-root-system` (5). 기약일 때만. θ = Σ m_iα_i |
| 카르탕 행렬 | $C = (c_{ij})$ | `cartan-matrix-of-a-root-system`. **c_ij = n(α_j, α_i) = 2⟨α_i, α_j⟩/⟨α_i, α_i⟩ = α_j(h_{α_i})**, [h_i, e_j] = c_ij e_j. 분모는 **앞** 첨자. 전치를 쓰는 책이 있다(Etingof 와 Geck 의 논문은 여기와 같다) |
| 형의 이름 | $\mathrm{A}_\ell$, …, $\mathrm{G}_2$, $\Phi(\mathrm{X})$ | `classification-of-connected-dynkin-diagrams`, `classical-root-systems`, `exceptional-root-systems`. **로만체 + "형"**. 이면체군 D_n, 교대군 A_X 와 구별한다. 반사군과 콕세터 군에서는 같은 이름이 콕세터 그래프의 형이고, B_ℓ형과 C_ℓ형 근계의 콕세터 그래프는 둘 다 B_ℓ 이다 |
| 부호 치환 | $T(e_i) = \eta_i e_{\sigma(i)}$ | `classical-root-systems` (4). 이 η_i 와 8단원의 η_i 는 다르다 |
| 쌍선형 형식의 리 대수 | $\mathfrak{o}(Q)$, $b_Q$ | `lie-algebra-of-a-bilinear-form`. AᵀQ + QA = O. 켤레를 쓰지 않는다 |
| 복소 직교·심플렉틱 리 대수 | $\mathfrak{so}_n(\mathbb{C})$, $\mathfrak{sp}_{2m}(\mathbb{C})$, $Q_n^{\pm}$, $i^*$, $\eta$, $\eta_i$ | 같은 항목. i* = n + 1 − i, Q_n^± 는 **반대각선** (i, i*) 에 η_i. **반대칭행렬 전체가 아니다**(그것은 𝔬(I_n) 이고 동형일 뿐이다). 실수의 𝔰𝔬(n)(행렬군 강의, ℝ 위)과 다르다. 𝔰𝔭 의 아래첨자는 2m |
| 그 기저, 대각행렬 | $F_{i,j}$, $d_i$, $\varepsilon_i$ | F_{i,j} = E_{i,j} − η_iη_jE_{j*,i*}. `roots-of-orthogonal-and-symplectic`: d_i = E_{i,i} − E_{i*,i*}, ε_i 는 i번째 대각성분을 읽는 범함수(𝔰𝔩_n 에서는 Σε_i = 0). 7단원의 ε_i(허용열)와 다르다 |
| 단순근 벡터 생성원 | $e_i$, $f_i$, $h_i$, $\mathfrak{n}^{\pm}$ | `simple-root-vector-generators`. 표준기저 e_i 와 같은 글자. 𝔫_n(F) 와 𝔫^± 는 다르다 |
| 슈발레 대합 | $\omega$ | `isomorphism-theorem-for-semisimple-lie-algebras` (3): e_i ↔ f_i, 𝔱 에서 −1. `matrices-attached-to-a-root-system` (1)의 ω 는 V 의 선형사상 |
| 근계에서 만든 행렬 | $u_j$, $v_\alpha$, $p_i(\alpha)$, $q_i(\alpha)$ | `matrices-attached-to-a-root-system`. V 의 기저. p_i 는 α_i 를 **더할** 수 있는 횟수, q_i 는 뺄 수 있는 횟수 |
| 근계에서 만든 리 대수 | $\mathfrak{g}$, $\dot v$, $\mathfrak{g}(\mathrm{X})$ | `simple-lie-algebra-of-a-root-system`: v̇(h_i) = n(v, α_i). 점은 시간 미분이 아니다. 𝔤(X) 는 예외형 다섯에만(`classification-of-simple-lie-algebras`). 가우스 합 𝔤_a 와 다르다 |
| 자기동형군 | $\operatorname{Aut}(L)$, $\exp(T)$, $\mathcal{E}(L)$ | `automorphisms-from-nilpotent-elements`. exp(T) 는 **멱영사상**의 유한 합. 𝓔(L) 은 exp(ad(x)), x 는 ad-멱영, 이 생성하는 부분군. Aut 은 군·체의 것과 같은 이름, 𝓔 는 초과함수 𝓔_L(변분법), 정수 기저 𝓔_d 와 다르다 |
| 퇴화도, 계수, 정칙 원소 | $\nu(x)$, $r(L)$, $L^{\mathrm{reg}}$ | `regular-elements-of-a-semisimple-lie-algebra`. ν(x) = dim Ker ad(x)^N, N = dim L. r(L) 은 그 최솟값 = dim 𝔱 |

**항목 안에서만 쓰는 이름**: W_r(`triangular-matrix-lie-algebras`), J = (Ker σ)^⊥, d(`casimir-map-of-a-representation`), N(w), m(`weyl-group-acts-simply-transitively`), 𝒦(`cartan-matrix-determines-the-root-system`), m_ij, ε_i(`admissible-unit-vectors`), H_n, P_σ(`classical-root-systems`), Q₈(`exceptional-root-systems` 의 ℝ⁸ 의 격자. **사원수군이 아니다**), 𝔱_k, Φ_k, E_k(`simplicity-and-irreducible-root-systems`), Ψ(`roots-of-orthogonal-and-symplectic`).

## 용어

- **"멱영"은 셋이다**: 멱영사상(`common-kernel-of-nilpotent-maps`, 아무 체. 실수에서는 선형대수 4 의 것과 같다), 멱영 리 대수(L^{[k]} = {0}), ad-멱영인 원소(L 위의 ad(x) 가 멱영사상). 𝔟₁(F) 처럼 멱영 리 대수의 원소가 멱영행렬이 아닐 수 있다. 군의 멱영과도 다르다.
- **대각화 가능**은 이 강의에서 V = {0} 위의 사상도 포함한다(`commuting-diagonalizable-maps-over-c`). 앞 정의 `eigenvalue-over-a-field` 는 dim ≥ 1 이다. **ad-대각화 가능** = ad(x) 가 대각화 가능(책의 "반단순 원소").
- **단순**은 "가환이 아니고 아이디얼이 둘뿐"이다. **단순 아이디얼**은 그 자신이 단순 리 대수인 아이디얼이다. 단순군과 구별한다.
- **V 에 기약으로 작용한다**(`irreducible-linear-lie-algebra`)는 L(V, V) 의 부분 리 대수에 쓰는 말이고 V ≠ {0} 이다.
- **완전 가약**은 `weyl-complete-reducibility-theorem` 의 진술 끝에서 정한다. 유한군의 완전가약성, 슈어 보조정리, 쌍대 표현은 여기의 것으로 대신하지 않고 거꾸로도 하지 않는다. 바일의 이름은 등분포 판정법, 바일–민코프스키 정리, 고윳값의 바일 부등식에도 있다.
- **토랄 부분대수**: 가환을 정의에 넣지 않고 (2)에서 증명한다. "카르탕 부분대수"는 별칭과 참고에만 있고 정의하지 않았다.
- **근, 근열은 두 번 정의된다**: 리 대수 쪽(`root-space-decomposition`, `root-strings-in-a-semisimple-lie-algebra`)과 근계 쪽(`root-system`, `two-roots-in-a-root-system`). 같다는 것은 `root-system-of-a-semisimple-lie-algebra` (4). 두 쪽 모두 β − qα, …, β + pα 이고 **q − p = n(β, α) = β(h_α)**. 다항식의 근이 아니다.
- **근계**는 늘 축소 근계이다(cα ∈ Φ 이면 c = ±1). **근계의 동형사상**은 정수 n 만 지키면 되고 내적은 지키지 않아도 된다.
- **"계수"는 여럿이다**: 근계의 계수(rank, dim E), 근의 계수(coefficient, 단순근으로 쓴 정수), L 의 계수 r(L). 행렬의 계수, 타원곡선의 계수와도 구별한다.
- **밑**은 근계의 밑이고 벡터공간의 기저, 거듭제곱의 밑과 다르다. **번호 붙인 밑**은 밑의 원소를 늘어놓은 **열**이다. **단순근**은 밑의 원소이다. p진수 입문의 단순근(중근이 아닌 근)과 다르다.
- **정칙은 둘이다**: Φ-정칙인 벡터 t ∈ E(어느 근과도 직교하지 않는다)와 L 의 정칙 원소. 뒤의 것은 Etingof 의 strongly regular 이다. L 의 **열린집합**은 `regular-elements-of-a-semisimple-lie-algebra` 가 ℝ^{2N} 으로 옮겨 정한다.
- **긴 근, 짧은 근**은 기약 근계에서만. **길이가 하나면 모두 긴 근이다.**
- **도형**은 그래프에 **겹수**(1, 2, 3)와 **화살표**(긴 근 → 짧은 근, 겹수 2 이상에만)를 붙인 것이고 평면도형이 아니다. 변은 하나이고 겹수는 거기 붙은 수이다. **부분도형**은 유도 부분그래프에서 겹수와 화살표를 그대로 둔 것. **허용열**(`admissible-unit-vectors`)은 변분법의 허용함수와 상관없다.
- **번호**(표의 약속): B, C, D 의 단순근의 번호는 **Geck 강의록과 반대**, F₄ 는 **Etingof 와 반대**이고 E, F₄, G₂ 는 Geck 의 Table 4 와 같다. 긴 단순근은 B_ℓ 에서 α₁, …, α_{ℓ−1}, C_ℓ 에서 α_ℓ, F₄ 에서 α₁, α₂, G₂ 에서 α₁. 범위는 A(ℓ ≥ 1), B(ℓ ≥ 2), C(ℓ ≥ 3), D(ℓ ≥ 4)라 이름이 겹치지 않는다. **Φ(C₂) 는 B₂형, Φ(D₃) 은 A₃형, Φ(D₂) 는 A₁ × A₁형**이다.
- **L 의 근계, L 의 딘킨 도형, L 의 형**은 `conjugacy-of-maximal-toral-subalgebras` 뒤에만 쓴다. 그 앞에서는 "𝔱 에 관한 L 의 근계"라 한다. "형"은 평면과 공간의 대칭의 회전극의 형과 다르다.
- 퀴버의 표현론 입문(`quiver-representations-intro.md`)과 겹치는 것: 그 강의의 **Q 의 근**·**양근**(`positive-roots-as-vectors-with-tits-form-one`)은 ℤ^{Q₀} 의 벡터이고 `tits-form-of-dynkin-quivers` 의 φ 가 근계의 원소로 옮긴다. **딘킨 퀴버**는 A, D, E 형뿐이고 화살표는 긴 근과 짧은 근을 나타내지 않는다. m_ij 는 화살표의 수이다.
- 리만 기하 입문(`riemannian-geometry-intro.md`)과 겹치는 것: 켤레 시각의 **겹수**(`conjugate-points-along-a-geodesic`)는 야코비 장의 공간의 차원이고 딘킨 도형의 변의 겹수와 다르다.
- 매끄러운 다양체(`smooth-manifolds.md`)와 겹치는 것: 리 군의 리 대수 𝔤 는 실수 위의 것이다(`lie-group`). 단일연결인 리 군에서는 리 대수 준동형이 군의 준동형으로 올라간다(`lifting-lie-algebra-homomorphisms` (2)).

## 증명되어 번호로 인용하는 것

리 대수와 근계 1단원(아이디얼과 몫)에서 증명되어 번호로 인용하는 것: `ideals-and-centralizers-in-a-lie-algebra`의 (1)–(5) ((1)(i)–(iii) 합과 교집합, M + I (2)(i)–(vi) 부분공간의 괄호, (v) [I, J] 는 아이디얼 (vi) [L, L] ⊆ W 이면 아이디얼 (3)(i)–(iv) (ii) Z(L) = Ker ad (iii) C_L(I) 는 아이디얼 (4)(i)–(iii) 정규화 (5)(i)–(v) 생성, (ii) 되풀이한 괄호의 일차결합 (iv) S 로 판정 (v) 준동형은 S 에서 정해진다), `quotient-lie-algebra`의 (1)–(4) ((1)(i)–(iii) 잘 정해짐, 아이디얼이어야 한다 (2)(i)–(iii) 표준 준동형 (3)(i)(ii) 차원 (4)(i)–(iii) L/I 가환 ⇔ [L, L] ⊆ I, 차원이 1 작은 아이디얼), `homomorphism-theorems-for-lie-algebras`의 (1)–(6) ((1) 몫을 거치기 (2)(3) 제1·제2 동형 정리 (4)(i)–(iii) 대응과 제3 (5)(i)–(v) 옮기기 (6) L/Z(L) ≅ Ran ad), `direct-sum-of-lie-algebras`의 (1)–(6) ((1)(i)–(iii) 리 대수 (2)(i)–(iii) 포함과 사영 (3)(i)(ii) 성분마다 (4)(i)–(iv) 아이디얼의 직합 (5) 두 아이디얼 (6) 부분 리 대수로 판정), `derivation-of-a-lie-algebra`의 (1)–(4) ((1)(i)(ii) Der(L), 생성하는 열로 판정 (2)(i)–(iii) [D, ad(x)] = ad(Dx) (3)(i)–(v) 보존되는 부분공간 (4)(i)–(iii) **라이프니츠**, 고윳값의 합), `simple-lie-algebra`의 (1)–(5) ((1) [L, L] = L, Z(L) = {0} (2)(i)(ii) 준동형 (3) 몫 (4)(i)–(iv) 2차원 이하, 단순이면 dim ≥ 3 (5) 𝔰𝔩₂(F) 는 1 + 1 ≠ 0 일 때만 단순).

리 대수와 근계 2단원(가해와 멱영)에서 증명되어 번호로 인용하는 것: `solvable-lie-algebra`의 (1)–(7) ((1)(i)–(iv) 항의 성질 (2) dim ≤ 2 (3)(i)(ii) 부분, 상, 몫 (4)(i)–(iii) 붙이기 (5) 합 (6)(i)(ii) [L, L] ≠ L, 가환 아이디얼 (7)(가)–(다) 가환인 몫의 열), `nilpotent-lie-algebra`의 (1)–(7) ((1)(i)–(iv) (iii) [L^{[j]}, L^{[k]}] ⊆ L^{[j+k]} (iv) 멱영이면 가해 (2) 작은 경우 (3)(i)(ii) 부분, 상, 몫 (4) 중심에 든 것으로 나누기 (5) 중심과의 만남 (6) ad 의 합성 (7) 아이디얼의 열), `triangular-matrix-lie-algebras`의 (1)–(6) ((1) 차원 (2) 곱 (3)(i)–(iii) 𝔟_n 은 가해, n ≥ 2 이면 멱영이 아니다 (4) 𝔫_n 은 멱영 (5) 𝔤𝔩_n(F), 𝔰𝔩_n(F) (6)(i)–(iii) 선형사상), `common-kernel-of-nilpotent-maps`의 (1)–(4) ((1)(i)–(iii) 기본 성질 (2) ad(N)^{2k−1} = o (3) 한 벡터로 나눈 기저 (4) **공통 핵**), `engel-theorem`의 (1)–(4) ((1) 순위삼각 기저 (2) M 은 멱영 (3) N^{dim V} = o, tr N = 0 (4)(i)(ii) **L 멱영 ⇔ 모든 ad(x) 멱영**), `invariance-lemma-for-lie-ideals`의 (1)–(4) (V_λ ≠ {0} 이 가정. (1) 선형 (2) λ([x, a]) = 0 (3) 불변 (4) 기약이면 V_λ = V), `lie-theorem`의 (1)–(6) ((1) 공통 고유벡터 (2) 동시 삼각화 (3) 기약이면 1차원 (4) [L, L] 의 작용 (5)(가)–(다) L 가해 ⇔ [L, L] 멱영 — (5)(6)은 유한차원 (6) 차원이 하나씩 느는 아이디얼), `radical-of-a-lie-algebra`의 (1)–(6) ((1) 있음 (2)(i)–(iii) 두 극단, 반단순이고 {0} 이 아니면 dim ≥ 3 (3) **가환 아이디얼로 판정** (4)(i)–(iii) L/Rad L (5) 전사 준동형 (6) 직합), `irreducible-linear-lie-algebra`의 (1)–(5) ((1) 근기는 스칼라 (2) Rad M = Z(M) (3) 반단순 ⇔ i_V ∉ M. **대각합이 모두 0 이면 반단순** (4) 단사인 기약 표현 (5) 𝔰𝔩_n(ℂ) 는 반단순).

리 대수와 근계 3단원(킬링 형식과 반단순성)에서 증명되어 번호로 인용하는 것: `invariant-forms-and-the-killing-form`의 (1)–(8) ((1)(i)–(iii) 직교여공간 (2) b_σ 는 불변 (3) I^⊥ 는 아이디얼 (4) Kil_I 는 Kil_L 의 제한(I 는 아이디얼) (5) 가환 아이디얼 (6) 동형사상 (7) 직합 (8) 𝔤𝔩_n, 𝔰𝔩_n 에서는 2n tr(AB)), `commuting-diagonalizable-maps-over-c`의 (1)–(5) ((1)(가)–(다) 판정 (2) 부분, 몫 (3)(i)(ii) **동시 고유공간 분해** (4) 합과 합성 (5)(i)–(iii) 멱영사상), `jordan-chevalley-decomposition-over-c`의 (1)–(5) ((1) **존재와 유일** (2)(i)(ii) 상수항 0 인 다항식 (3)(i)–(iii) 일반화된 고유공간 (4) 사상으로 옮기기 (5)(i)(ii) ad), `trace-lemma-for-solvability`의 (1)·(2) ((1)(가)(나) L(V, V) 의 부분 리 대수 (2) 표현), `cartan-criterion-for-solvability`의 (1)–(3) ((1) **가해 ⇔ [L, L] ⊆ L^⊥** (2)(i)–(iii) L^⊥ ⊆ Rad L (3) 멱영이면 Kil_L = 0. 역은 말하지 않는다), `semisimple-iff-killing-form-nondegenerate`의 (1)–(3) ((1) **반단순 ⇔ 비퇴화** (2) 행렬식 (3) 반단순인 아이디얼), `decomposition-into-simple-ideals`의 (1)–(5) ((1) L = I ⊕ I^⊥ (2) **단순 아이디얼로의 분해** (3)(i)(ii) 유일성과 모든 아이디얼 (4)(i)–(iii) [L, L] = L, 몫, 상 (5) 거꾸로), `derivations-and-jordan-decomposition-in-semisimple-lie-algebras`의 (1)–(4) ((1) 미분은 내부 미분 (2) 미분의 두 부분(반단순이 아니어도) (3) **추상 조르당 분해** (4)(i)–(iv) 성질).

리 대수와 근계 4단원(바일의 완전 가약성)에서 증명되어 번호로 인용하는 것: `constructions-of-lie-algebra-representations`의 (1)–(5) ((1)(i)–(iii) 몫 (2)(i)–(iii) 직합 (3)(i)(ii) 쌍대 (4)(i)–(iii) **불변 벡터 = 얽힘 사상** (5) 불변 형식과 β_b), `schur-lemma-for-lie-algebra-representations`의 (1)–(5) ((1)(i)–(iii) (2) 자기 얽힘은 스칼라 (3) 동형인 둘 (4) 나오는 횟수 (5) 단순이면 불변 대칭 형식은 c·Kil_L), `casimir-map-of-a-representation`의 (1)–(4) ((1) 비퇴화와 쌍대기저 (2) 기저와 무관 (3)(i)–(iii) 교환 (4) tr = d, 기약이면 스칼라), `weyl-complete-reducibility-theorem`의 (1)–(3) ((1) **불변인 여공간** (2) **기약으로의 분해** (3) 나오는 횟수), `decomposition-of-sl2-representations`의 (1)–(5) ((1) 분해 (2) 고윳값은 정수, dim V_{(−j)} = dim V_{(j)} (3) 나오는 횟수 (4)(i)–(iii) X, Y 의 작용 (5) 차원이 표현을 정한다), `jordan-decomposition-in-representations`의 (1)–(4) ((1) 선형사상의 리 대수 (2) σ(x_s), σ(x_n) (3)(i)(ii) 따름, 단사이면 거꾸로 (4) 반단순인 부분 리 대수).

리 대수와 근계 5단원(근 공간 분해)에서 증명되어 번호로 인용하는 것: `toral-subalgebra`의 (1)–(7) ((1) 작은 경우 (2) 가환 (3) 붙이기 (4) 극대인 것이 있다 (5)(i)–(iii) 분해, 괄호, Kil_L (6) 반단순에서 𝔱 = {0} ⇔ L = {0} (7) 동형사상. (6)만 반단순), `centralizer-of-a-maximal-toral-subalgebra`의 (1)–(4) ((1) **C_L(𝔱) = 𝔱** (2) Kil_L 의 제한은 비퇴화 (3) 극대 ⇔ C_L(T) = T (4) N_L(𝔱) = 𝔱), `root-space-decomposition`의 (1)–(7) ((1) **분해** (2) 괄호, 근 벡터는 ad-멱영 (3)(i)–(iii) Kil_L, −α ∈ Φ (4) 근이 𝔱^∨ 를 생성 (5) t_λ 와 (λ, μ) (6) [x, y] = Kil_L(x, y)t_α (7) 동형사상), `sl2-triple-of-a-root`의 (1)–(6) ((1) (α, α) ≠ 0, h_α (2)(i)–(iv) λ(h_α) = 2(λ, α)/(α, α) (3) **삼중** (4) 𝔰𝔩₂(ℂ) → L (5) 정수성 (6) 동형사상), `root-spaces-are-one-dimensional`의 (1)–(5) ((1) **1차원** (2) 복소수배 (3) dim L = dim 𝔱 + \|Φ\| (4)(i)–(iii) 삼중의 유일성, S_α (5) Kil_L 을 근으로), `root-strings-in-a-semisimple-lie-algebra`의 (1)–(5) ((1)(i)–(iii) β(h_α) = q − p (2) 반사 (3)(i)–(iii) **[L_α, L_β] = L_{α+β}** (4) 𝒱_{p+q} (5) p(q + 1), q(p + 1)).

리 대수와 근계 6단원(근계와 바일 군)에서 증명되어 번호로 인용하는 것: `root-system`의 (1)–(7) (정의의 조건도 (i)–(iv) 이다. (1)(i)–(iv) 반사 (2) 첫 성질 (3) 계수 0, 1 (4)(i)–(v) 내적의 크기와 동형 (5) 부분 근계 (6)(i)(ii) 직교하는 합집합 (7)(i)–(iii) 쌍대), `two-roots-in-a-root-system`의 (1)–(4) (β ≠ ±α. (1) 곱은 0, 1, 2, 3 (2) 길이의 비 (3) 내적의 부호와 합, 차 (4)(i)–(iii) 근열, 항은 넷 이하), `base-of-a-root-system`의 (1)–(8) ((1) 피하는 벡터 (2) **밑의 존재** (3)(i)–(iii) 모든 밑의 모양 (4)(i)–(v) 성질, (iii) 두 단순근의 내적 ≤ 0 (5) 동형사상 (6) 둔각이면 일차독립 (7) 단순근의 일부 (8) 쌍대), `simple-reflections-and-height`의 (1)–(6) ((1)(i)(ii) s_i 가 음근으로 보내는 양근은 α_i 뿐 (2) n(ρ, α_i) = 1 (3)(i)(ii) 단순근 빼기 (4)(i)–(iii) 높이 (5) **하나씩 더하기** (6) 더할 수 있는 단순근), `weyl-group-of-a-root-system`의 (1)–(7) ((1)(i)–(v) 원소, 유한군 (2) 근은 단순근을 옮긴 것 (3) **단순 반사가 생성** (4) 밑 쪽으로 옮기기 (5) 밑에 추이적 (6) 모든 근은 어떤 밑의 원소 (7) 동형과 쌍대), `weyl-group-acts-simply-transitively`의 (1)–(5) ((1) 두 반사 지우기 (2)(i)–(iii) len(w) = N(w) (3)(i)–(iii) **단순 추이성** (4) w₀ (5)(i)–(iii) **계수 2 의 분류**, \|W\| = 4, 6, 8, 12), `irreducible-root-system`의 (1)–(6) ((1) 밑으로 판정 (2)(i)–(iii) 기약 성분 (3)(i)–(iii) 바일 군의 작용 (4) 두 길이, 길이가 같으면 옮겨진다 (5)(i)–(iv) **가장 높은 근** (6) 동형과 쌍대).

리 대수와 근계 7단원(딘킨 도형의 분류)에서 증명되어 번호로 인용하는 것: `cartan-matrix-of-a-root-system`의 (1)–(7) ((1) 성분 (2) 도형과 행렬 (3) 양의 정부호, det C ≠ 0 (4) 밑과 무관 (5) 부분도형 (6) **기약 ⇔ 연결** (7) 쌍대는 Cᵀ, 화살표 뒤집기), `cartan-matrix-determines-the-root-system`의 (1)–(4) ((1) 같은 카르탕 행렬 (2) 계수의 집합 𝒦 (3) **동형 ⇔ 도형이 동형** (4) 기약이면 내적은 상수배), `admissible-unit-vectors`의 (1)–(9) ((1) 일부 (2) 숲 (3) 겹수의 합 ≤ 3 (4) 겹수 3 이면 n = 2 (5) 사슬 줄이기 (6) 특징은 하나 이하 (7) 겹수 2 의 양쪽 (8) 1/p + 1/q + 1/r > 1 (9) 단순근), `classification-of-connected-dynkin-diagrams`의 (1)–(4) ((1) **분류** (2) 겹치지 않는다 (3)(i)–(iii) 길이와 겹수 (4) 쌍대는 B 와 C 만 바뀐다), `classical-root-systems`의 (1)–(6) ((1) 밑과 근의 개수 (2) 양근 (3)(i)(ii) 형, 작은 n (4)(i)–(iii) 바일 군, 위수 (n + 1)!, 2ⁿn!, 2ⁿ⁻¹n! (5) 가장 높은 근 (6) 쌍대), `exceptional-root-systems`의 (1)–(7) ((1) E₈ 240개 (2) E₇ 126개 (3) E₆ 72개 (4) F₄ 48개 (5) G₂ 12개 (6)(i)(ii) **분류의 완성** (7) 가장 높은 근의 계수).

리 대수와 근계 8단원(고전 리 대수)에서 증명되어 번호로 인용하는 것: `root-system-of-a-semisimple-lie-algebra`의 (1)–(6) ((1) 유리수 값 (2) 기저, dim_ℝ E = dim_ℂ 𝔱 (3) 내적 (4) **Φ 는 근계**, n(λ, α) = λ(h_α) (5)(i)–(iii) h_{α_i} 는 𝔱 의 기저, c_ij = α_j(h_{α_i}) (6) 동형사상), `simplicity-and-irreducible-root-systems`의 (1)–(4) ((1) 대각행렬은 ad-대각화 가능 (2) **근 벡터로 읽기**(L 이 반단순이라는 가정) (3)(i)–(iii) 아이디얼의 직합 (4) **단순 ⇔ 기약**), `root-system-of-sl-n`의 (1)–(5) (n ≥ 2. (1) 𝔱 (2) 근 ε_i − ε_j (3) 삼중 (4) A_{n−1}형 (5) 단순), `lie-algebra-of-a-bilinear-form`의 (1)–(6) ((1) 부분 리 대수 (2) 좌표 바꾸기 (3) 대각합 0 (4) n ≥ 3, Qᵀ = ±Q 가역이면 기약·반단순 (5)(i)–(iv) 성분, F_{i,j}, 기저, 대각행렬 (6) 𝔰𝔬₁, 𝔰𝔭₂, 𝔰𝔬₂), `roots-of-orthogonal-and-symplectic`의 (1)–(6) (경우 (B)(C)(D). (1) 𝔱 (2) 근의 표 (3) h_{ε_i} = 2d_i, h_{2ε_i} = d_i (4) 형의 표 (5) **𝔰𝔬₄(ℂ) 만 단순이 아니다** (6) 𝔰𝔬₃, 𝔰𝔬₄).

리 대수와 근계 9단원(동형 정리와 분류)에서 증명되어 번호로 인용하는 것: `simple-root-vector-generators`의 (1)–(4) ((1) 관계식 (2) 근 벡터를 괄호로 (3) **생성**, L = 𝔫⁻ ⊕ 𝔱 ⊕ 𝔫⁺ (4) 다른 선택), `isomorphism-theorem-for-semisimple-lie-algebras`의 (1)–(3) ((1) **동형 정리** (2) 근계가 동형이면 리 대수가 동형 (3) 슈발레 대합), `matrices-attached-to-a-root-system`의 (1)–(3) (기약 근계. (1) 뒤집기 (2)(i)(ii) 두 보조정리 (3) 관계식), `simple-lie-algebra-of-a-root-system`의 (1)–(4) ((1) 기약과 반단순 (2) 근계 (3) 단순, dim = ℓ + \|Φ\| (4) **존재 정리**, 기약이 아니어도 된다), `automorphisms-from-nilpotent-elements`의 (1)–(4) ((1) 멱영 미분의 지수 (2) 켤레, 𝓔(L) 은 정규부분군 (3) 근 벡터 (4) 행렬), `regular-elements-of-a-semisimple-lie-algebra`의 (1)–(5) ((1) ν(h) (2)(i)(ii) 다항식으로 가려내기 (3) 열린집합을 채운다 (4) dim 𝔱 = r(L) (5) **극대 토랄 = 정칙 원소의 중심화**), `conjugacy-of-maximal-toral-subalgebras`의 (1)–(3) ((1) **𝓔(L) 로 켤레** (2) 근계는 L 만으로 (3) 동형의 판정), `classification-of-simple-lie-algebras`의 (1)–(4) ((1) **분류의 표** — 형, 리 대수, 계수, 차원 (2) 겹치지 않는다 (3) 작은 경우의 동형 (4) 반단순 리 대수).

## 다루지 않은 것과 조심할 것

- **다루지 않은 것**: 세르의 표시, 보편 포락 대수와 푸앵카레–버코프–비트 정리, 레비 분해, 최고 무게에 의한 표현의 분류와 바일 지표 공식, 리 대수의 표현의 텐서곱, 카르탕 부분대수의 일반 정의, 바일 방과 콕세터 군의 일반론(둘 다 강의 '반사군과 콕세터 군'에 있다), 실수 위의 반단순 리 대수, 슈발레 군, 축소가 아닌 근계.
- 카르탕 행렬의 첨자를 쓸 때마다 B₂형(긴 α₁, 짧은 α₂)을 넣어 본다: c₁₂ = −1, c₂₁ = −2 이고 α₁(h_{α₂}) = −2, α₂(h_{α₁}) = −1.
- Kil_M 을 Kil_L 의 제한으로 쓸 수 있는 것은 M 이 **아이디얼**일 때이다. 부분 리 대수에서는 다르다.
- 근 벡터로 근계를 읽는 판정은 **L 이 반단순임을 먼저** 보여야 한다.
- 𝔰𝔬₂(ℂ) 는 1차원 가환이라 반단순이 아니다. 고전 리 대수에 관한 일반 문장에는 n = 1, 2, 4 를 넣어 본다.

## 판과 책에 따라 다른 것

- Etingof 의 root system 은 축소 조건이 없고(그쪽의 reduced 가 여기의 근계), 쌍대근을 쌍대공간에 두며, 토랄 부분대수의 정의에 가환을 넣는다. Geck 은 토랄이라는 이름을 쓰지 않는다. Hall 의 so(n; ℂ) 는 여기의 𝔬(I_n) 이다.
- 네 출처(Etingof, Geck 둘, Hall)는 모두 열린 라이선스가 아니다. 문장과 예를 옮기지 않는다.
- **비가환환 입문**(`noncommutative-algebra-intro.md`)과 겹치는 이름: 반단순, 근기, 멱영, 대각합 형식, 미분, 중심화는 환과 대수의 말로도 쓴다. 리 대수의 것인지 환의 것인지 적는다.
- 미분체와 초등함수로 적분하기(`differential-fields-and-elementary-integration.md`)와 겹치는 것: **환의 미분**(`derivation-of-a-ring`)은 가환환의 곱에 대한 곱의 법칙이고 여기의 미분 Der(L)(`derivation-of-a-lie-algebra`)은 괄호에 대한 것이다. "미분"만 쓰지 않고 앞말을 붙인다.
- 고전역학의 수학(`classical-mechanics-intro.md`)과 겹치는 것: 그 강의의 **심플렉틱 행렬**(`symplectic-matrix`)은 실행렬이고 군의 기호를 두지 않는다. 푸아송 괄호가 리 대수를 이룬다는 것은 `poisson-bracket` (7)이다.
