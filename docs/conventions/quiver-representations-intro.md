# 퀴버의 표현론 입문 (`quiver-representations-intro`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 직접 쓰는 선행 강의의 약속은 `ring-theory-2.md`, `modules-2.md`, `noncommutative-algebra-intro.md`, `lie-algebras-and-root-systems.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- **퀴버는 유한**이고 Q₀ ≠ ∅ 이다. Q₁ = ∅ 이어도 되고, 고리와 겹화살표를 허용한다. 연결, 비순환, 고리 없음, 단순 퀴버라는 가정은 쓰는 진술마다 적는다.
- **체는 아무 체 F** 이다(유한체 포함). 대수적으로 닫힌 체를 쓰는 것은 `indecomposable-modules-over-a-polynomial-ring` (4)(iii), `classification-of-kronecker-representations` (3), `equivalence-of-matrix-pencils` (3)뿐이고 그 자리에 적는다. 가브리엘 정리와 유한 표현형의 판정은 체와 방향에 상관없다.
- **경로의 곱은 오른쪽에서 왼쪽**이다. a_k⋯a_1 은 a_1 을 먼저 지나고, qp 는 p 를 먼저 지난다. 그래서 표현은 **왼쪽** FQ-가군이다. 곱의 순서가 반대인 책에서는 오른쪽 가군이 된다.
- 표현의 정의(`representation-of-a-quiver`)는 **차원을 묻지 않는다**. 유한차원이라는 가정은 항목마다 진술의 첫머리에 적는다. 차원벡터, 쌍대, Ext¹ 과 6–8단원의 표현은 유한차원이다.
- **영표현은 표현**이지만 직기약이 아니고 단순도 아니다. 빈 직합은 영표현이다.
- 표현의 번호는 위첨자 V^{(k)}, 아래첨자는 꼭짓점과 화살표(V_i, V_a)이다.
- **표현의 범주를 만들지 않았다.** "반사 함자", "콕세터 함자"는 표현과 사상에 표현과 사상을 주는 규칙의 이름이고, 항등사상과 합성을 지킨다는 것은 진술의 번호로 증명한다. 동형류의 집합이나 확대 전체의 집합도 만들지 않는다. 분류는 "목록의 정확히 하나와 동형이다"로 적는다.
- 3단원의 일반론은 **유한 길이의 왼쪽 R-가군**으로 증명하고, 표현의 경우를 따로 번호로 두었다(`fitting-lemma-for-modules` (4), `local-endomorphism-ring` (5), `krull-schmidt-theorem` (4), `cancellation-for-direct-sums` (5)). 표현에는 그 번호를 인용한다. 순환이 있는 퀴버에서도 유한차원 표현이면 쓸 수 있다.
- 5단원은 정수 벡터와 그래프만 다루고 표현을 쓰지 않고, 8단원의 분류는 7단원에 기대지 않는다. 오일러 형식의 이름과 기호는 5단원이 주므로, 그보다 앞인 `euler-form-as-hom-minus-ext` 는 식을 그대로 적는다.
- 받아들이는 사실을 새로 두지 않았고 선택 공리를 쓰지 않는다(가산 선택, 의존 선택 포함).

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 퀴버 | $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ | `quiver`. 화살표 a 의 시작점 𝗌(a), 끝점 𝗍(a). 유리수체 ℚ 가 아니다 |
| 반대 퀴버, 부분 퀴버 | $Q^{\mathrm{op}}$, $Q'$, $Q[S]$ | `quiver`. Q[S] 는 S 안의 화살표를 모두 갖는다 |
| 이음 그래프 | $G_Q$ | `quiver`. 고리를 버리고 겹화살표를 변 하나로 본다. **아무 퀴버에나** 있다 |
| 표현, 사상 | $V = ((V_i), (V_a))$, $f = (f_i)$ | `representation-of-a-quiver`. V_a : V_{𝗌(a)} → V_{𝗍(a)} |
| 사상의 공간 | $\operatorname{Hom}_Q(V, W)$, $\operatorname{End}_Q(V)$, $1_V$ | 같은 항목 (3). End_Q(V) 는 F-대수 |
| 차원벡터 | $\underline{\dim}\, V \in \mathbb{Z}^{Q_0}$, $e_i$, $x \le y$ | 같은 항목 (4). 순서는 좌표마다. e_i 는 단위벡터 |
| 꼭짓점의 단순표현 | $\mathsf{S}_i$ | 같은 항목 (6). i 에만 F, 화살표는 모두 0(고리도) |
| 쌍대표현 | $V^\vee$, $f^\vee$, $\eta_V$, $U^\perp$ | `dual-quiver-representation`. **V^∨ 는 Q^op 의 표현**, U^⊥ 는 소멸 부분표현 |
| 제한, 영으로 늘림 | $V\vert_{Q'}$, $V'\vert^{Q}$ | `extension-by-zero-from-a-subquiver` |
| 받침, 그 위의 조각 | $\operatorname{supp} V$, $V^{[S]}$ | 같은 항목. supp V 는 꼭짓점의 집합 |
| 경로 | $\varepsilon_i$, $\mathrm{Path}_Q(i, j)$, $qp$, $V_p$, $p^{\mathrm{op}}$ | `path-in-a-quiver`. Path_Q(i, j) 는 **i 에서 j 로**, ε_i 는 길이 0 |
| 경로 대수 | $FQ$, $\mathrm{Path}_Q$, $x_p$ | `path-algebra`. x_p 는 p-계수. 기저 Path_Q 는 무한할 수 있다 |
| 표현과 가군 | $\mathsf{M}(V)$, $\mathsf{V}(M)$ | `representations-as-modules-over-the-path-algebra` |
| 화살표 아이디얼 | $\mathfrak{r}_Q$ | `radical-of-the-path-algebra`. 비순환이면 Jac(FQ) 와 같다 |
| 직합 중복도 | $\operatorname{mult}_X(M)$, $\operatorname{mult}_X(V)$ | `krull-schmidt-theorem` (3), (4)(ii). X 는 직기약 |
| 사영표현, 단사표현 | $\mathsf{P}_i$, $\mathsf{P}_i(Q)$, $\mathfrak{r}\mathsf{P}_i$, $\mathsf{I}_i$ | `projective-representations-of-a-quiver`, `injective-representations-of-a-quiver`. 𝖯_i = 𝖵(FQε_i), 𝖨_i = 𝖯_i(Q^op)^∨. 유한차원으로 쓰는 것은 비순환일 때 |
| 사상의 차이 | $d_{V,W}$, $L_{Q_0}(V, W)$, $L_{Q_1}(V, W)$ | `first-extension-space-of-representations`. d(f)_a = W_a f_{𝗌(a)} − f_{𝗍(a)} V_a |
| Ext¹, 확대 | $\operatorname{Ext}^1_Q(V, W)$, $[g]$, $E_g$, $\xi_g$, $[\xi]$, $u^*$, $\psi_*$ | 같은 항목. **V 의 W 에 의한 확대**는 0 → W → E → V → 0. 정해진 벡터공간 L_{Q₁}/Ran d 이다 |
| 오일러 형식, 대칭 형식 | $\langle x, y \rangle_Q$, $(x, y)_Q$ | `tits-form-of-a-quiver`. **첨자 Q 를 늘 붙인다.** ⟨,⟩_Q 는 대칭이 아니고 내적이 아니다 |
| 티츠 형식 | $q_Q(x) = \langle x, x \rangle_Q$ | 같은 항목. (x, x)_Q = 2q_Q(x) |
| 화살표의 수 | $m_{ij}$ | 같은 항목. i 와 j 사이의 화살표를 **두 방향 합쳐** 센다. m_ii 는 고리의 수 |
| 벡터의 반사, 뒤집은 퀴버 | $s_i(x) = x - (x, e_i)_Q\, e_i$, $\sigma_i Q$ | `reflections-on-dimension-vectors`. s_i 는 고리 없는 i 에서만. σ_i 는 i 에 붙은 화살표를 모두 뒤집는다 |
| 유클리드 그래프 | $\widetilde{\mathrm{A}}_n$, $\widetilde{\mathrm{D}}_n$, $\widetilde{\mathrm{E}}_6, \widetilde{\mathrm{E}}_7, \widetilde{\mathrm{E}}_8$, $\delta$ | `euclidean-graphs`. **첨자는 꼭짓점 수 − 1.** Ã_n 은 n ≥ 2, D̃_n 은 n ≥ 4 |
| 딘킨 퀴버의 형 | $\mathrm{X}_\ell$, $\nu$, $\varphi$ | `tits-form-of-dynkin-quivers`. 번호 ν : {1, …, ℓ} → Q₀, φ(x) = Σ x_{ν(k)} α_k. **첨자는 꼭짓점 수** |
| 콕세터 변환 | $c$, $j_t$, $x^{[t]}$ | `coxeter-transformation-of-a-dynkin-quiver`. c = s_{i_n} ∘ ⋯ ∘ s_{i_1}. 고리 없는 퀴버의 아무 나열에나 있다. x^{[t]} 는 되풀이한 열로 t 번 반사한 벡터 |
| 되풀이한 퀴버와 표현 | $Q^{[t]}$, $V^{[t]}$ | `sinks-sources-and-admissible-orderings`, `reflection-functors-and-indecomposables` (3) |
| 반사 함자 | $\mathcal{R}_i^+ V$, $\mathcal{R}_i^- V$ | `reflection-functor`. **+ 는 싱크, − 는 소스**에서. 둘 다 σ_iQ 의 표현 |
| 한 꼭짓점의 두 사상 | $V_i^{\mathrm{in}}$, $V_i^{\mathrm{out}}$, $\xi_{V,i}$, $\zeta_{V,i}$ | 같은 항목. ξ : V_i^in → V_i, ζ : V_i → V_i^out. 확대 ξ 와 글자가 같다 |
| 되돌아오는 사상 | $\kappa_V$, $\lambda_V$ | `reflection-functors-are-almost-inverse`. κ_V : 𝓡⁻𝓡⁺V → V, λ_V : V → 𝓡⁺𝓡⁻V |
| 콕세터 함자 | $\mathcal{C}^+$, $\mathcal{C}^-$, $\mathsf{T}_k^+$, $\mathsf{T}_k^-$ | `coxeter-functors`. 비순환 퀴버와 허용 순서에서. 값은 다시 Q 의 표현 |
| 부분공간의 배치 | $(E; U_1, \dots, U_n)$, $\mathsf{A}(E; U_1, \dots, U_n)$ | `three-subspaces-of-a-vector-space`. 𝖠 는 배치가 주는 n-부분공간 퀴버의 표현 |
| 배치의 조각 | $\mathsf{B}_S$, $\mathsf{Y}$, $b_S$, $y$ | 같은 항목. 𝖸 는 평면의 서로 다른 세 직선, b_S 와 y 는 중복도 |
| 크로네커 퀴버의 표현 | $(U, W; A, B)$, $\mathsf{L}_k$, $\mathsf{L}_k^*$, $\mathsf{R}(T)$, $\mathsf{R}^\infty(T)$, $\mathsf{R}_{p,m}$, $\mathsf{R}_{\infty,m}$ | `representations-of-the-kronecker-quiver`. 𝖫_k 의 차원벡터는 (k, k + 1), 𝖫_k^* 는 (k + 1, k) |
| 구간 표현 | $[i, j]$, $e_{[i,j]}$, $\mathsf{M}_{[i,j]}$ | `interval-representations`. **정수의 구간.** 𝖬_{[i,j]} 는 표현이고 가군 𝖬(V) 가 아니다 |
| 지속성 가군의 수 | $V_{i,j}$, $r_{i,j}(V)$, $m_{i,j}(V)$ | `barcode-of-a-persistence-module`. r 은 V_i → V_j 의 계수, m 은 [i, j] 의 중복도 |

**항목 안에서만 쓰는 이름**: 행렬의 묶음 F^d_M(`representation-of-a-quiver` (5)), 사이클 퀴버의 X(m)(`quivers-containing-a-cycle-have-infinitely-many-indecomposables`), 네 부분공간의 𝖦(M, T)·𝖧_λ(`four-subspaces-of-a-vector-space`), 포함이 주는 J^{K,L}_p(`persistent-homology-of-a-filtration`), 삼각행렬의 대수 𝒯_n(`path-algebra-examples`), 순환을 지나는 단순표현 V^{(f)}(`simple-representations-of-a-quiver` (4)), 연결 사상 δ, δ′(`six-term-exact-sequence-of-ext`), 직합에 넣는 ι_a(`reflection-functor`. 직합의 ι_k 는 표현의 사상이다), 끝없는 열 Y(m) 과 M_k(`euclidean-quivers-have-infinitely-many-indecomposables`), 중복도의 열의 집합 P(d)(`endomorphisms-of-indecomposables-over-dynkin-quivers`), 행렬 쌍이 주는 V(A, B)(`equivalence-of-matrix-pencils`).

## 용어

- **퀴버**(`quiver`): **고리**, **겹화살표**(시작점과 끝점이 **모두** 같은 두 화살표. 방향이 반대인 둘은 겹화살표가 아니다), **화살표의 방향만 바꾼 퀴버**, **연결 퀴버**, **단순 퀴버**(고리가 없고 두 꼭짓점 사이의 화살표가 두 방향 합쳐 많아야 하나). 이음 그래프를 **바탕 그래프**라고도 하는 것은 단순 퀴버일 때이다.
- **이름이 있는 퀴버**(`quiver` (6)): **고리 퀴버**, **크로네커 퀴버**(a, b : 1 → 2), **한 줄 퀴버**(방향은 아무래도 좋다. "한 방향인" 한 줄 퀴버만 k → k + 1), **n-부분공간 퀴버**(k → n + 1). **사이클 퀴버**(`quivers-containing-a-cycle-have-infinitely-many-indecomposables`)도 방향이 자유이고, n = 1 은 고리, n = 2 는 화살표 둘이다.
- **방향 있는 순환**과 **비순환 퀴버**(`path-in-a-quiver`)는 방향을 따른 것이다. 이음 그래프에 사이클이 있어도 비순환일 수 있다. 숲이면 비순환이다((6)).
- **단순표현**은 부분표현이 둘뿐인 표현이고 𝖲_i 만이 아니다. 방향 있는 순환이 있으면 더 있다(`simple-representations-of-a-quiver` (4)). **멱영표현**은 충분히 긴 경로가 모두 0 으로 작용하는 유한차원 표현이고, 비순환이면 모두 멱영표현이다((3)).
- **직기약가군**, **직기약 표현**(`indecomposable-module`): 0 이 아니고 0 아닌 두 부분의 직합이 아니다. **기약**은 단순과 같은 말이므로 직기약의 뜻으로 쓰지 않는다. "분해불가능"이라고도 쓰지 않는다.
- **국소환**(`local-endomorphism-ring`)은 **비가환환도 포함**한다: 가역원이 아닌 두 원소의 합이 가역원이 아니다.
- **사영표현**, **단사표현**은 유한차원 표현만 가리키고 **붙여 쓴다**. 시험하는 표현도 유한차원이다. **올림**은 전사를 지나게 하는 사상이다.
- **확대의 동치**(`first-extension-space-of-representations`)는 양 끝에서 항등사상인 동형이다. 가운데 표현이 동형이라는 것보다 강하다.
- **싱크**는 나가는 화살표가 없는 꼭짓점, **소스**는 들어오는 화살표가 없는 꼭짓점이다. 화살표가 하나도 붙지 않은 꼭짓점은 둘 다이고, 고리가 있는 꼭짓점은 둘 다 아니다.
- **허용 순서**(`sinks-sources-and-admissible-orderings`): 화살표의 **끝점이 앞**에 온다. 앞에서부터 싱크이다. **싱크의 열**, **소스의 열**은 반사할 때마다 그때의 퀴버에서 싱크, 소스인 꼭짓점의 열이다.
- **딘킨 퀴버**(`tits-form-of-dynkin-quivers`): 이음 그래프가 A_ℓ, D_ℓ(ℓ ≥ 4), E₆, E₇, E₈ 인 단순 퀴버. B, C, F, G 는 없다. **유클리드 그래프**에는 고리와 겹화살표에 해당하는 Ã₀, Ã₁ 을 넣지 않았다. 그래서 딘킨이 아닌 연결 퀴버는 고리, 두 꼭짓점 사이의 화살표 둘, 유클리드 부분그래프 가운데 하나를 갖는다고 셋으로 나눠 적는다.
- **Q 의 근**, **Q 의 양근**(`positive-roots-as-vectors-with-tits-form-one`)은 딘킨 퀴버에서만 쓰고 **ℤ^{Q₀} 의 벡터**이다. 근계 Φ(X_ℓ) 의 원소와는 φ 로 짝짓는다((1)).
- **유한 표현형**(`quivers-of-finite-representation-type`)은 F 위의 직기약 표현이 동형을 빼고 유한 개라는 말이다. 연결이 아니어도 된다. 판정이 F 에 상관없다는 것은 정리이다((4)).
- **배치를 나눈다**, **조각**은 `three-subspaces-of-a-vector-space` 의 말이다. **행렬 쌍의 동치**는 (A, B) 를 (PAR, PBR) 로 바꾸는 것이다(`equivalence-of-matrix-pencils`). 두 행렬에 **같은** P, R 을 쓴다.
- **지속성 가군**은 한 방향 한 줄 퀴버의 유한차원 표현이다. **바코드**의 **막대** [i, j] 는 **양 끝을 포함**한다. **여과**는 K_1 ⊆ ⋯ ⊆ K_n 이고 이웃한 둘이 같아도 되며 빈 복합체도 된다.

## 다른 강의와 겹치는 이름과 기호

- **표현**: 군의 표현(`representation-of-a-group`), 리 대수의 표현(`representation-of-a-lie-algebra`)과 다르다. 직합, 쌍대, 부분표현, 중복도도 정의가 따로이다. 쌍대표현은 이 강의에서 붙여 쓰고 **다른 퀴버의 표현**이 된다. 군의 쌍대 표현은 같은 군의 표현이다.
- **사영표현**은 군 코호몰로지 입문의 **사영 표현**(`projective-representation`, 스칼라를 빼고 준동형)과 띄어쓰기만 다르고 뜻이 다르다. 가군 2 의 유한생성 사영 가군(`finitely-generated-projective-module`)과도 정의가 따로이다.
- **Ext¹**: 가군 2 의 Ext¹_R(M, N) 은 표시를 골라 만든 Ext_ε(N) 을 가리키는 글자이고, 여기의 Ext¹_Q(V, W) 는 식으로 정해진 벡터공간이다. 둘이 같다고 증명하지 않았다. 모형 이론의 Ext 와도 다르다.
- **중복도는 둘이다**: mult_X 는 직기약 X 가 **직합**에 나타나는 횟수, [V : S] 는 단순표현이 **조성열**에 나타나는 횟수이다. 𝖯_i 에서 mult_{𝖲_i} 는 0 일 수 있지만 [𝖯_i : 𝖲_i] 는 1 이상이다.
- **국소환**은 가환대수 입문의 (R, 𝔪)(`local-ring`)과 정의가 따로이고, 가환환에서는 같은 뜻이다. **피팅 분해**는 피팅 아이디얼, 피팅 부분군과 이름만 같다. **크룰–슈미트**도 크룰 차원과 관계없다.
- **경로**: 그래프의 경로(`walk-and-path-in-a-graph`)는 꼭짓점이 겹치지 않지만 퀴버의 경로는 **겹쳐도 되고** 방향을 따른다. 위상의 경로와도 다르다. 계산 복잡도의 유향그래프는 화살표가 순서쌍이라 겹화살표가 없다.
- **s_i 와 c**: 리 대수와 근계의 단순반사, 콕세터 군의 생성원 s_i 와 글자가 같다. 딘킨 퀴버에서는 φ 가 둘을 잇는다(`tits-form-of-dynkin-quivers` (2)). 여기의 s_i 는 딘킨이 아니어도 있고 ℤ^{Q₀} 위의 사상이다. **σ_i** 는 퀴버를 바꾸는 것이고 콕세터 군의 기하 표현 σ_i 가 아니다. **m_ij** 는 화살표의 수이고 콕세터 행렬의 성분이 아니다.
- **𝖬, 𝖵, 𝖠, 𝖡, 𝖦, 𝖧, 𝖫, 𝖱, 𝖲, 𝖳, 𝖨, 𝖸** 같은 산세리프 글자는 여러 강의가 쓴다. 여기서는 모두 표현이나 가군이고(𝖵 는 가군에 표현을 주는 규칙), 작용소 𝖬_a, 민코프스키 한계 𝖡_K, 관성군 𝖨_P, 가우스 합 𝖦, 양자 게이트 𝖧·𝖲·𝖳 와 다르다.
- **⟨x, y⟩_Q 와 (x, y)_Q**: 내적과 순서쌍의 꼴이지만 첨자 Q 로 가린다. **\underline{\dim}** 은 프랙털 기하의 아래 상자 차원 \underline{\dim}_B 와 꼴이 같다.
- **[i, j]**: 정수의 구간이다. 실수의 닫힌구간, 리 괄호, 부분순서집합의 구간과 같은 꼴이다. **[ξ], [g]** 는 확대와 쌍의 류이다.
- 리만 기하 입문(`riemannian-geometry-intro.md`)과 겹치는 것: 그 강의의 **고리**(`homotopy-of-nearby-loops`)는 닫힌 연속 경로이고 퀴버의 고리와 다르다.
- 함수해석(`functional-analysis.md`)과 겹치는 것: 𝖬(Z)(`invariant-positive-functional`)는 양의 범함수의 집합이고 퀴버의 표현에서 만든 가군 𝖬(V) 가 아니다.

## 증명되어 번호로 인용하는 것

1단원(퀴버와 표현): `quiver`의 (1)–(6) ((1) 방향 (2) 부분 퀴버 (3) 연결 성분, (ii) 연결의 판정 (4) 그래프에 방향 정하기 (6) 이름이 있는 퀴버), `representation-of-a-quiver`의 (1)–(6) ((2) 동형은 꼭짓점마다 (3) Hom 공간 (4) **차원벡터는 동형에서 같다** (6) 𝖲_i 와 Hom), `subrepresentation-and-quotient-representation`의 (1)–(6) ((2) 핵과 상 (3) 동형 정리 (4) 짧은 완전열 (5) 차원벡터의 덧셈 (6) 한 꼭짓점에서 만드는 부분표현), `direct-sum-of-quiver-representations`의 (1)–(6) ((2)(iv) 사상으로 판정 (3) 차원벡터 (4) 사상의 행렬 (5) 멱등 (6)(ii) 직합인자의 판정 (iii) **갈라진다**), `dual-quiver-representation`의 (1)–(6) ((2) 두 번의 쌍대 (3) 완전열), `extension-by-zero-from-a-subquiver`의 (1)–(4) ((1) Hom 이 같다 (3) 늘려서 얻는 표현 (4) 연결 성분마다 나누기), `path-in-a-quiver`의 (1)–(6) ((2) 표현과 경로 (3) **비순환의 네 조건** (4) 비순환의 성질 (6) 숲).

2단원(경로 대수): `path-algebra`의 (1)–(6) ((1) 대수 (2) 멱등원 ε_i 와 FQε_i 의 기저 (3) **유한차원 ⇔ 비순환** (5) 보편 성질 (6) 반대 대수), `representations-as-modules-over-the-path-algebra`의 (1)–(6) ((1)–(3) **𝖬 와 𝖵 는 서로 역** (4) Hom 과 End (5) 부분·몫·직합), `path-algebra-examples`의 (1)–(5) ((2) 고리는 F[X] (3) 한 방향 한 줄은 삼각행렬), `simple-representations-of-a-quiver`의 (1)–(4) ((1)(iii) 조성열 (2) **비순환이면 𝖲_i 뿐** (3) 멱영표현의 판정 (4) 순환이 있을 때), `radical-of-the-path-algebra`의 (1)–(4) ((1)(ii) 𝔯^k (iii) 𝔯/𝔯² (v) FQε_i 의 꼭대기 (2) **비순환이면 Jac = 𝔯** (3) 유한 길이와 반단순), `quiver-determined-by-its-path-algebra`의 (1)–(4) ((3) **비순환이면 FQ ≅ FQ′ ⇔ Q ≅ Q′**). FQε_i 에서 나가는 준동형은 `endomorphism-ring-of-a-left-module` (3)(i)에 e = ε_i 를 넣는다.

3단원(크룰–슈미트): `indecomposable-module`의 (1)–(7) ((1) 같은 말 (2) 표현 (3) **직기약으로 나누기** (4) 단순이면 직기약 (5)(i)–(iv) 옮기기, 받침은 연결 (6) End = F 이면 직기약 (7) 역의 반례), `fitting-lemma-for-modules`의 (1)–(5) ((2) **피팅 분해** (3) 직기약이면 동형이거나 멱영 (4) 표현), `local-endomorphism-ring`의 (1)–(5) ((2) **직기약 ⇔ End 가 국소환** (3) 합이 동형 (5) 표현), `krull-schmidt-theorem`의 (1)–(5) ((1) 한 조각 바꾸기 (2) **정리** (3) 직합 중복도 (4) 표현 (5) 반례), `cancellation-for-direct-sums`의 (1)–(6) ((1) 중복도로 판정 (2) **소거** (4) 직합인자 (5) 표현 (6) 반례), `indecomposable-modules-over-a-polynomial-ring`의 (1)–(7) ((1) **목록 F[X]/(p^m)** (2) End (3) 분해 (4) 조르당 블록 (5) 끝없이 많다), `quivers-containing-a-cycle-have-infinitely-many-indecomposables`의 (1)–(5) ((1) End(X(m)) (3) 품을 조건 (4) **무한히 많다** (5) 유한하면 숲).

4단원(사영표현과 확대): `projective-representations-of-a-quiver`의 (1)–(5) ((1) 기저와 차원벡터 (2) **Hom(𝖯_i, V) ≅ V_i** (3) 올림 (4) 극대 부분표현, 직기약 (5) 비순환이면 모든 사영표현), `injective-representations-of-a-quiver`의 (1)–(5) ((2) 기저 (3) **Hom(V, 𝖨_i) ≅ V_i^∨** (4) 극소 부분표현 (5) 모든 단사표현), `first-extension-space-of-representations`의 (1)–(8) ((1) Ker d = Hom (3) 모든 확대는 E_g 꼴 (4)(i) **류와 확대** (iii) 확대 사이의 사상 (5) 갈라짐 (6) 직합 (7) 단순표현 사이는 화살표의 수 (8) 쌍대), `euler-form-as-hom-minus-ext`의 (1)–(3) ((1) **dim Hom − dim Ext¹** (2) V = W (3) 완전열), `six-term-exact-sequence-of-ext`의 (1)–(3) ((1) 둘째 자리의 완전열, δ(h) = h^*[ξ] (2) 첫째 자리의 완전열, **δ′(h) = −h_*[ξ]** (3)(i)–(iv) 전사, 올림과 연장의 판정), `subrepresentations-of-projectives-are-projective`의 (1)–(6) ((1) 사영의 판정 (2) 단사의 판정 (3) **부분표현은 사영** (4) 길이 1 의 분해 (6) 차원벡터).

5단원(티츠 형식): `tits-form-of-a-quiver`의 (1)–(5) ((2) 방향 (3) e_i 에서의 값 (4) 받침이 서로소 (5) 부분 퀴버), `reflections-on-dimension-vectors`의 (1)–(5) ((2) q_Q 를 지킨다 (3) σ_iQ, (ii) 오일러 형식 (5) 움직이지 않는 벡터), `euclidean-graphs`의 (1)–(3) ((1) **이웃의 합 = 2δ_i** (2) (δ, e_i)_Q = 0 (3) 모양), `graphs-without-euclidean-subgraphs`의 (1)·(2) ((2) **유클리드 부분그래프가 없는 연결 그래프는 A, D, E 의 정확히 하나**), `tits-form-of-dynkin-quivers`의 (1)–(5) ((2)(i)–(iii) **근계로 읽기** (3) 양의 정부호 (4) 판정 (5) 그래프로 판정), `positive-roots-as-vectors-with-tits-form-one`의 (1)–(5) ((1) 근계와의 짝 (3) 반사 (4) 단위벡터까지 내리기 (5) **개수**), `coxeter-transformation-of-a-dynkin-quiver`의 (1)–(5) ((1) 움직이지 않는 벡터 (2) 딘킨이면 유한 위수 (3) **양의 벡터를 벗어난다** (4) 벗어나기 직전은 e_{j_t} (5) 유클리드의 δ).

6단원(반사 함자): `sinks-sources-and-admissible-orderings`의 (1)–(5) ((2) 허용 순서 ⇔ 비순환 (3) 되풀이 (5) 숲이면 방향 옮기기), `reflection-functor`의 (1)–(5) ((3) 차원 (4) 영표현이 될 때 (5) 쌍대), `reflection-functors-are-almost-inverse`의 (1)–(6) ((1)·(2) κ 와 λ (3) 𝖲_i 떼기 (4)·(5) 판정 (6) 상이 되는 표현), `reflection-functors-and-indecomposables`의 (1)–(3) ((1) 일곱 조건 (2) **𝖲_i 가 아니면 직기약으로 간다** (3)(iii) 차원벡터가 정한다 (iv) 존재), `reflection-functors-preserve-hom`의 (1)–(6) ((1) 싱크 (2) 소스 (3) End (5) V^{[T]} = 0 이면 End = F (6) Ext¹), `coxeter-functors`의 (1)–(6) ((2) 영으로 가는 직기약은 𝖳_k (3)·(4) 되돌아오기 (5) Hom (6) **𝒞⁺V = 0 ⇔ V 가 사영**), `reflection-functor-examples`(방법. 단계 1–5).

7단원(가브리엘 정리): `indecomposables-over-dynkin-quivers-reach-simples`의 (1)–(4) ((1) 내려간다 (2) 되짚기 (3) 차원벡터가 정한다), `gabriel-theorem-for-dynkin-quivers`의 (1)–(5) ((1) 양근이다 (2) **양근마다 하나** (3) 목록과 개수 (4) 모든 표현 (5) 방향과 체), `endomorphisms-of-indecomposables-over-dynkin-quivers`의 (1)–(4) ((1) **End = F, Ext¹(V, V) = 0** (4) 사이클의 X(2)), `three-subspaces-of-a-vector-space`의 (1)–(6) ((1) 배치와 표현 (2) 직기약 12개 (3) 배치의 분류 (4) y 의 계산 (5) 한 기저 (6) 아홉 차원), `four-subspaces-of-a-vector-space`의 (1)–(4) ((2) 끝없이 많다 (3) 평면의 네 직선 (4) 화살표가 넷 이상인 꼭짓점), `euclidean-quivers-have-infinitely-many-indecomposables`의 (1)–(3) ((2) **유클리드** (3) 품고 있을 때), `quivers-of-finite-representation-type`의 (1)–(4) ((1)(가)–(마) **같은 말**, 연결이면 유한 표현형 ⇔ 딘킨 (2) 목록 (3) 아니면 무한 열 (4) 방향과 체).

8단원(크로네커 퀴버와 바코드): `representations-of-the-kronecker-quiver`의 (1)–(5) ((2)(iv) 한 사상이 동형 (3) 서로 다르다 (4) q_Q = (x_2 − x_1)²), `classification-of-kronecker-representations`의 (1)–(5) ((1) 차원벡터 (2) **분류** (3) 닫힌 체 (4) 모든 표현), `equivalence-of-matrix-pencils`의 (1)–(4) ((1) 동치와 동형 (3) **표준형** (4) 특수한 블록의 수), `interval-representations`의 (1)–(5) ((2) A_n 의 양근 (3) **분류** (5) 두 여과에 맞는 기저), `barcode-of-a-persistence-module`의 (1)–(3) ((1) 계수 (2) **m 을 r 로 구하는 식** (3) 바코드가 표현을 정한다), `persistent-homology-of-a-filtration`의 (1)–(3).

## 다루지 않은 것과 조심할 것

- **다루지 않은 것**: 관계식이 있는 퀴버, 아우슬란더–라이텐 이론, 유클리드 퀴버의 표현의 일반 분류(고리 퀴버와 크로네커 퀴버만 있다), 길들인 형과 야생형, 카츠의 정리, 표현이 이루는 다양체와 군작용, 홀 대수, 무한차원 표현의 분류, 표현의 범주, 2 이상의 Ext, 콕세터 변환의 위수의 값, 바코드의 안정성, 실수로 번호 붙은 지속성 가군.
- **차원벡터가 같아도 동형이 아닐 수 있다**(`representation-of-a-quiver` (4)). 정하는 것은 딘킨 퀴버의 **직기약** 표현(가브리엘 정리)이나 사영표현(`subrepresentations-of-projectives-are-projective` (6)(ii))일 때이다.
- **딘킨이 아니면 q_Q(x) = 1 인 벡터를 근이라 하지 않는다.** 크로네커 퀴버에서 δ = (1, 1) 은 q_Q = 0 이고 직기약 표현이 여럿이다.
- 반사 함자는 𝖲_i 를 영표현으로 보낸다. "직기약이면 직기약으로 간다"에는 V ≇ 𝖲_i 가 있어야 한다. 같은 까닭으로 𝓡⁻𝓡⁺V ≅ V 에도 조건이 있다.
- 일반 문장에는 화살표 없는 퀴버, 한 점, 고리 하나, 방향이 반대인 화살표 둘, 크로네커 퀴버, F = 𝔽₂, 영표현을 넣어 본다.

## 책마다 다른 것

- Krause(`krause-quivers-reflection-functors`)는 표현을 X = (X_i, X_α), 반사 함자를 S_i^± 로 적는다. 경로의 순서는 여기와 같다.
- Etingof(`etingof-introduction-to-representation-theory`)는 형식 B 로 말하고 근을 B(x, x) = 2 인 벡터로 정한다. B 는 여기의 (x, y)_Q 이므로 q_Q(x) = 1 과 같은 말이다.
- Thomas(`thomas-coxeter-groups-and-quivers`)는 순환 없는 퀴버만 다룬다. Ringel(`ringel-quivers-of-type-a`)의 A_n 은 유한차원을 가정하지 않는다.
- Carlsson–de Silva(`carlsson-de-silva-zigzag-persistence`)는 방향이 섞인 한 줄 퀴버의 표현을 지그재그 가군이라 한다. 막대를 반열린구간 [b, d + 1) 로 적는 문헌이 많다.
