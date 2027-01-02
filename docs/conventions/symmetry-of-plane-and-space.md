# 평면과 공간의 대칭 (`symmetry-of-plane-and-space`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- 8단원 56항목이다(기하 42, 군론 14. 군론은 3단원의 열과 `finite-subgroups-of-o3`, `crystallographic-point-groups-in-space`, `translations-from-the-group-structure`, `isomorphic-crystallographic-groups`). 정의 8, 명제 6(이름이 `-examples` 로 끝나는 것), 보조정리 1(`pole-equation`), 정리 41. 연습문제는 51개이다.
- **받아들이는 사실을 새로 두지 않았고 선택 공리(가산·의존 선택 포함)를 쓰지 않았다.**
- 줄곧 같은 순서로 증명한다: 강체 운동을 (A, b) 로 적고, 행렬 쪽(점군)을 먼저 분류한 뒤, 원점을 옮겨 b 를 줄인다. 그림에 기대는 단계는 없다.
- **정다면체는 깃발로 정의한다**: Fig(K) 가 깃발 전체에 추이적으로 작용하는 볼록다면체. 면이 합동인 정다각형이라는 것은 따라 나온다(`regular-polyhedron` (4)(5)). 거꾸로 익숙한 정의에서 이 정의가 나온다는 것은 증명하지 않았다.
- **벽지군은 이산이고 일차독립인 평행이동 둘을 가진 E(2) 의 부분군이다.** 몫이 콤팩트하다는 말로 정의하지 않는다.
- 같은 것으로 보는 기준이 군마다 다르다: 유한 부분군은 켤레, 띠무늬군은 닮음 켤레(7종. 추상군으로는 4종), 벽지군은 아핀 켤레 = 동형(17종), 정다면체는 닮음(5개), 결정학적 점군은 O(3) 에서의 켤레(32).
- 경계 경우도 진술에 든다: n = 1, 자명군, L_G = {0}, Dp_1(반사 하나), Dp_2, Ds_2. **Ds_1 은 쓰지 않는다**(Cs_2 와 켤레이다).

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 강체 운동 | $(A, b)$, $\operatorname{E}(n)$, $\operatorname{E}^{+}(n)$, $\operatorname{lin}(f)$ | `euclidean-group`: x ↦ Ax + b, A ∈ O(n). lin(f) = A, E⁺(n) 은 det A = 1 인 것. fg 는 g 를 먼저 한다. 평행이동은 (I, b). **원점을 s 로 옮기면 (A, b) 는 (A, b + s − As) 꼴이 된다**((4)). `matrix-group-examples` 의 유클리드 군(블록행렬)과 같은 군을 사상으로 적은 것이다 |
| 고정 방향 성분 | $V$, $b_1$, $b_2$ | `fixed-point-decomposition-of-isometries`: V = Ker(A − I), b = b₁ + b₂, b₁ ∈ V 가 **고정 방향 성분**. 고정점이 있을 필요충분조건은 b₁ = 0 |
| 초평면에 대한 반사 | $\operatorname{Mir}_W$ | `isometries-as-products-of-reflections`. W 는 ℝⁿ 의 초평면. 유클리드 평면기하의 Ref_ℓ 은 ℂ 위의 것이다 |
| 평면의 회전행렬과 반사행렬 | $\operatorname{Rt}(\theta)$, $\operatorname{Rf}(\varphi)$ | `plane-isometries-in-matrix-form`. **Rf(φ) 의 거울의 방향은 각 φ/2 이다.** Rf(0) = diag(1, −1). 미끄럼 반사의 **축**과 **미끄럼 벡터** b₁ ≠ 0. ϖ 는 ℝ² 와 ℂ 를 잇는 전단사이고 이것으로 trs, turn, Ref_ℓ 과 맞춘다 |
| 공간의 강체 운동 | (기호 없음) | `classification-of-space-isometries`: 직선 p + ℝu 둘레의 회전, **나사 운동**(t ≠ 0. 회전과 겹치지 않는다)과 축, 미끄럼 반사, **회전반사**(중심만 정의하고 축은 정의하지 않는다). ℝ³ 의 초평면은 "평면", ℝ² 의 초평면은 "직선"이라 한다 |
| 점들의 평균 | $\operatorname{mean}(X)$ | `finite-isometry-group-fixes-a-point`. X 는 공집합이 아닌 유한집합 |
| 반바퀴 회전 | $h_\ell$ | `space-isometry-examples`. 직선 ℓ 둘레의 180도 회전. **꼭 "회전"을 붙인다** |
| 도형의 대칭변환군 | $\operatorname{Fig}(X)$, $\operatorname{Fig}^{+}(X)$ | `symmetry-group-of-a-figure`: f(X) = X 인 f ∈ E(n) 전체. **대칭군이라 부르지 않는다**(S_X 의 이름). Fig⁺ 는 E⁺(3) 과의 교집합이고 `finite-rotation-group-examples` 에서 정한다 |
| 평면의 유한군 | $\mathrm{Cp}_n$, $\mathrm{Dp}_n$ | `finite-rotation-groups-of-the-plane`, `finite-subgroups-of-o2`. O(2) 의 부분군, n ≥ 1. 원소는 n 개, **2n 개**. Dp_n 은 M = Rf(0) 을 품는다 |
| 정n각형 | $v_k$, $\mathrm{Vp}_n$, $r_0$ | `symmetries-of-regular-polygons`. n ≥ 3. Vp_n 은 표준 정n각형의 꼭짓점의 집합, 도형은 그 볼록 껍질 |
| 원점을 고정하는 군으로 보기 | $K^{\circ}$ | {(A, 0) : A ∈ K} ⊆ E(n). `plane-point-group-examples`(O(2))와 `classification-of-finite-rotation-groups`(O(3)) 두 곳에서 정한다. 위상의 내부가 아니다 |
| 회전극 | $\operatorname{Poles}(G)$, $\lvert G_p \rvert$ | `poles-of-a-rotation-group`: 항등원이 아닌 G 의 원소가 고정하는 단위벡터. **회전극의 위수**는 \|G_p\|, **회전극의 형**은 궤도마다의 위수를 r₁ ≤ … ≤ r_k 로 늘어놓은 것 |
| 공간의 순환·이면체 회전군 | $A^{\uparrow}$, $K^{\uparrow}$, $a_k$, $\mathrm{Cs}_n$, $\mathrm{Ds}_n$ | `cyclic-and-dihedral-rotation-groups`. A^↑ = diag(A, det A) ∈ SO(3). Cs_n = Cp_n^↑(n ≥ 1), Ds_n = Dp_n^↑(**n ≥ 2**, 원소 2n 개). 축은 e₃ |
| 정사면체 회전군 | $\mathrm{Ts}$, $X_T$, $v_1, \dots, v_4$, $P$, $A_\sigma$ | `tetrahedral-rotation-group`. P 는 좌표를 돌리는 위수 3 의 행렬. A_σ 는 v_i 를 v_{σ(i)} 로 보내고 det A_σ = sgn σ |
| 정팔면체 회전군 | $\mathrm{Os}$, $X_O$, $X_C$ | `octahedral-rotation-group`. 행렬식 1 인 부호 붙은 순열행렬 24개. X_O 는 ±e_i 여섯, X_C 는 정육면체의 꼭짓점 여덟 |
| 정이십면체 회전군 | $\mathrm{Is}$, $X_I$, $w_1, \dots, w_6$, $\gamma$, $B$, $D$ | `icosahedral-rotation-group`. **γ = (1 + √5)/2 는 황금비**이고 군의 원소나 곡선이 아니다. D = diag(1, −1, −1). 반사군과 콕세터 군의 H₃형, H₄형 근계도 같은 γ 를 쓴다 |
| 정십이면체의 꼭짓점 | $X_D$, $\delta$, $X_{p,q}$ | `five-regular-polyhedra`: δ = γ − 1. **X_D 의 좌표는 Is 와 맞는 쪽이고 거울상을 쓰면 군이 어긋난다.** X_{p,q} 는 `uniqueness-of-regular-polyhedra` 에서 유형마다의 표준 꼭짓점 집합 |
| 각기둥, 각뿔 | $\mathrm{Prism}_{n,h}$, $\mathrm{Pyr}_{n,h}$, $(v, t)$ | `finite-rotation-group-examples`. (v, t) 는 v ∈ ℝ² 와 높이 t 의 점. **예외: 각기둥 n = 4, h = 1/√2(정육면체)와 각뿔 n = 3, h = √2(정사면체)** |
| 노출면 | $\operatorname{Fc}_K(a)$ | `faces-of-a-convex-polyhedron`: ⟨·, a⟩ 가 K 에서 최댓값을 갖는 점들. 차원 0, 1, 2 가 **꼭짓점, 모서리, 면**. **바깥 단위법선**, K 의 중심 o, 면의 중심 c_F(꼭짓점의 평균)도 여기에서 정한다 |
| 깃발과 유형 | $(v, E, F)$, $\{p, q\}$, $n_0, n_1, n_2$ | `regular-polyhedron`. **{p, q} 는 순서가 있다**: p 는 면의 꼭짓점의 수, q 는 꼭짓점을 품는 면의 수. {4, 3} 은 정육면체, {3, 4} 는 정팔면체. n₀, n₁, n₂ 는 꼭짓점·모서리·면의 수 |
| 쌍대 다면체 | $K^{\ast}$ | `regular-polyhedra-examples`. 중심이 0 인 정다면체에서만. X_B 는 쌍삼각뿔의 꼭짓점 |
| 거울과 점대칭을 넣은 군 | $K^{\pm}$, $\operatorname{Mx}(K, L)$ | `finite-subgroups-of-o3`: K^± = K ∪ −K, L ⊆ K 가 지표 2 이면 Mx(K, L) = L ∪ −(K − L). **Mx 는 −I 를 품지 않는다.** G ∩ SO(3) 이 **딸린 회전군**. K − L 은 차집합이다 |
| 평행이동과 점군 | $L_G$, $T_G$, $P_G$ | `translation-lattice-and-point-group`: L_G ⊆ ℝⁿ 은 벡터의 집합, T_G 는 평행이동의 부분군, P_G = lin(G) 가 **점군**. **평행이동 계수**는 L_G 의 계수. T_G 는 G 의 정규부분군이다 |
| 격자의 전체 점군 | $\operatorname{O}_L$ | 같은 항목. A L = L 인 A ∈ O(n) 전체. 정수환 𝒪 와 다르다 |
| 반사가 격자에서 고정하는 것 | $L^{M}$, $L^{-M}$ | `lattices-with-a-reflection`: Mx = x, Mx = −x 인 x ∈ L. 거듭제곱이 아니다. L^M + L^{−M} 이 L 이면 **직사각 꼴**, 지표가 2 이면 **마름모 꼴** |
| 격자의 같음 | $\approx$ | `five-plane-lattice-types`. 정사각 격자와 육각 격자는 `square-and-hexagonal-lattices` |
| 공간의 격자 둘 | $\mathbb{Z}^3$, $\Lambda$, $\Lambda_0$ | `crystallographic-point-groups-in-space`. Λ 는 육각 꼴의 격자. **결정학적 점군**은 어떤 격자를 보존하는 O(3) 의 부분군 |
| 띠무늬군 | $\mathrm{p1}, \mathrm{p11g}, \mathrm{p11m}, \mathrm{p1m1}, \mathrm{p2}, \mathrm{p2mg}, \mathrm{p2mm}$ | `classification-of-frieze-groups`. **바로 선 글씨.** 기준 자리는 L_G = ℤe₁(`frieze-group`)이고 격자 ℤa 의 a 는 띠의 방향. M = Rf(0) |
| 두 줄의 점 | $\operatorname{Dots}(U, D)$ | `frieze-examples`. U 는 윗줄, D 는 아랫줄의 자리. F + ℤ 는 도형을 띠로 늘어놓은 것 |
| 벽지군 | $\mathbf{p1}, \mathbf{pm}, \dots, \mathbf{p6m}$ | `seventeen-wallpaper-groups` 와 7단원. **굵은 글씨.** pmm, pmg, pgg, cmm, p4m, p4g, p6m 의 짧은 이름을 쓴다. 긴 이름 p2mm, p2mg, p2gg, c2mm, p4mm, p4gm, p6mm 은 별칭뿐이다 |
| 산술류 | C1, C2, C3, C4, C6, D1p, D1c, D2p, D2c, D3a, D3b, D4, D6 | `thirteen-arithmetic-classes`. 격자와 점군의 짝 (L, P) 의 종류(`wallpaper-group`). **D3a 는 J 를 가진 것이고 p31m, D3b 는 −J 를 가진 것이고 p3m1 이 된다** |
| 산술류의 모형 | $a_1$, $a_2$, $L_{\mathrm{hex}}$, $K$, $W$, $J$ | 같은 항목. a₁ = e₁, a₂ = Rt(2π/3)e₁, K = Rf(0), W = Rf(π/2)(좌표를 바꾼다), J = Rf(2π/3). 7·8단원이 다시 쓴다 |
| 평행이동 성분과 자료 | $t_G$, $\operatorname{Wp}(L, m)$, $\operatorname{Wp}(L, m, M, w)$ | `translation-part-of-a-wallpaper-group`. t_G : P → ℝ²/L. Wp 의 m 은 회전의 위수, M 은 반사행렬, w 는 M 의 평행이동 성분의 대표 |
| 회전의 중심이 되는 벡터 | $Z_R$ | `wallpaper-groups-with-rotations-only`. L 에 대한 지표는 m = 2, 3, 4, 6 에서 차례로 4, 3, 2, 1 |
| 반사 방향의 수 | $\operatorname{r}(G)$ | `invariants-of-wallpaper-groups`. **거울**(반사가 G 에 드는 직선)의 방향의 수. **으뜸 중심**은 점군의 회전의 위수가 m ≥ 2 일 때 위수 m 인 회전의 중심. r(G) = 0 이어도 점군에 반사행렬이 있을 수 있다(pg, pgg) |
| 무늬 | $\operatorname{Bars}(E, V)$, $L_2$, $L_4$, $X + L$ | `wallpaper-examples`. 정수점에서 뻗는 가로 토막과 세로 토막. L_2, L_4 는 k − l 이 2, 4 의 배수인 (k, l) 의 격자 |

**항목 안에서만 쓰는 이름**: 한 글자는 단원마다 뜻이 바뀌므로 쓰는 자리에서 밝힌다.

- K: 유한군·회전군(2–4단원), 볼록다면체(4단원), 반사행렬 Rf(0)(7·8단원).
- P: 정사면체의 행렬(3단원), 점군(5–8단원). M: 반사행렬(2단원에서는 Rf(0) 하나).
- L: 격자(5–8단원), Mx(K, L) 의 부분군(4단원). 둘이 함께 나오는 `crystallographic-point-groups-in-space` 는 L′ 을 쓴다.
- W: 초평면이나 직선(1단원), 반사행렬 Rf(π/2)(7·8단원). E: 모서리(4단원), 토막의 집합(8단원). F: 면, 도형. D: 대각행렬(3단원), 아랫줄(6단원).
- ψ: 닮음 켤레의 x ↦ cQx + s(6단원), 아핀변환 x ↦ Sx + s(7·8단원).

## 용어

- 1–2단원: **강체 운동**·**평행이동**(`euclidean-group`), **고정 방향 성분**, **축**·**미끄럼 벡터**, **나사 운동**·**회전반사**, **꼬인 위치**·**반바퀴 회전**, **대칭변환**·**대칭변환군**.
- 3–4단원: **회전극**·**회전극의 위수**·**회전극의 형**, **표준 회전군**(Cs_n, Ds_n, Ts, Os, Is. `classification-of-finite-rotation-groups`), **볼록다면체**·**노출면**·**바깥 단위법선**, **깃발**·**정다면체**·**유형**·**닮았다**, **딸린 회전군**, **쌍대 다면체**.
- 5–6단원: **이산**, **점군**·**평행이동 계수**, **정사각 격자**·**육각 격자**, **직사각 꼴**·**마름모 꼴**, 격자의 다섯 **유형**(빗, 직사각, 마름모, 정사각, 육각), **결정학적 점군**, **띠무늬군**·**닮음 켤레**·**기준 자리**, 띠무늬군의 **종류**.
- 7–8단원: **벽지군**·**아핀 켤레**·**산술류**, **평행이동 성분**, **결정학적 군**(E(n) 의 이산부분군으로 L_G 가 ℝⁿ 의 격자인 것. `translations-from-the-group-structure`), **거울**·**으뜸 중심**.
- **꼴·유형·종류·형·산술류를 바꾸어 쓰지 않는다**: "꼴"은 격자와 반사 하나의 관계(둘), "유형"은 격자 자체(다섯)나 정다면체의 {p, q}, "형"은 회전극의 위수의 목록, "종류"는 띠무늬군·벽지군과 강체 운동의 분류, "산술류"는 짝 (L, P). 정사각 격자에는 직사각 꼴인 반사와 마름모 꼴인 반사가 다 있고, 육각 격자의 반사는 모두 마름모 꼴이다.
- **p1, p2 는 띠무늬군과 벽지군에 다 있다.** 글로 쓸 때 "벽지군 p1", "띠무늬군 p2"처럼 밝힌다. 벽지군의 긴 이름 p2mm, p2mg 도 띠무늬군의 이름과 같다.
- **순환군과 이면체군**: Cp_n, Dp_n 은 평면의, Cs_n, Ds_n 은 공간의 구체적인 행렬군이고, D_n(`dihedral-group`, n ≥ 3)은 ℤ_n 위의 치환의 군이다. n ≥ 3 이면 셋은 동형이고(`symmetries-of-regular-polygons` (4)) 같은 집합은 아니다. n = 2 인 Dp_2, Ds_2 는 D_n 으로 적지 않는다. 산술류 D1p … D6, 무한 이면체군 D_∞(`infinite-dihedral-group`), 고전 근계의 Φ(D_n)(`classical-root-systems`)도 다른 것이다.
- **볼록다면체와 다면체**: 볼록집합과 선형계획법의 `polyhedron` 은 유계가 아니거나 공집합이어도 되고 별칭에 "볼록다면체"가 있다. 여기의 볼록다면체는 ℝ³ 의 유계인 다면체로 한 평면에 들지 않는 것이다. 그 강의는 극점을 꼭짓점이라 부르지 않는데, 여기서는 차원 0 인 노출면을 꼭짓점이라 하고 극점과 같음을 증명한다(`faces-of-a-convex-polyhedron` (2)). 면은 회전계의 면(`faces-of-a-rotation-system`), 다이어그램의 면(`faces-of-a-diagram`)과 다르고, 깃발은 `barycentric-subdivision` 의 깃발과 다르다.
- **격자**: 여기의 L 은 ℝⁿ 의 기저가 생성하는 덧셈군이고 대수적 수론의 `lattice-in-rn`(글자 𝔏)과 같은 뜻이다. 격자 경로, 격자점, 안정 매칭의 격자와는 다른 말이다. 계수가 n 보다 작은 L_G 는 격자라 부르지 않는다(띠무늬군의 ℤa).
- **이산**: 강체 운동의 군에 대한 말이다(`discrete-group-of-isometries-of-rn`). 평행이동만 있으면 `discrete-subgroup-has-basis` 의 ℝᵐ 의 이산 부분군과 같다((5)). 쌍곡기하의 "이산적으로 작용한다"(`discrete-group-of-hyperbolic-isometries`)와는 공간이 다르다.
- **{p, q}** 는 쌍곡기하의 {n, k} 타일 깔기(`regular-hyperbolic-tilings`)와 순서가 같다: 앞이 다각형의 변의 수, 뒤가 꼭짓점에 모이는 수.
- **L_G, T_G, P_G, r**: 그래프의 라플라스 행렬 L_G, 부호의 생성행렬의 사상 T_G 와 글자가 겹친다. \operatorname{r} 는 `ruzsa-modelling-lemma` 의 증명에도 다른 뜻(q 로 나눈 나머지)으로 나온다.
- **극과 쌍대**: 회전극은 극점(`extreme-point`)이나 유리형 함수의 극이 아니다. 쌍대는 쌍대공간·쌍대 부호와 다르므로 "쌍대 다면체"로 쓴다.
- **닮음**: 유클리드 평면기하의 닮음사상은 ℂ 위의 것이고, 행렬의 닮음은 S⁻¹AS 이다. 여기의 닮음 켤레는 c > 0, Q ∈ O(2) 인 x ↦ cQx + s 에 의한 켤레이다.
- **반사**: 근계의 s_α(`root-system`)와 선형대수 3 의 H_u 는 원점을 지나는 거울만 다룬다. Mir_W 의 W 는 원점을 지나지 않아도 된다.
- 볼록다포체와 격자점 세기(`convex-polytopes-and-lattice-points.md`)와 겹치는 것: 여기의 면은 그 강의의 **패싯**, 노출면은 진면이다(`face-of-a-polytope` (5)). 쌍대 K^\* 는 중심이 0 일 때 극쌍대 K^△ 의 양수배이다(`face-lattice-examples` (3)). 다섯 유형을 개수만으로 얻는 것은 `combinatorially-regular-polytopes` 이다.
- 군 코호몰로지 입문(`group-cohomology-intro.md`)과 겹치는 것: 그 강의의 A^↑·A^↓(`dimension-shifting`)는 G-가군 A 로 만든 가군이고 회전군의 A^↑·K^↑ 와 글자만 같다.
- 특수상대성이론의 수학(`special-relativity-intro.md`)과 겹치는 것: 민코프스키 공간의 **등거리변환**(`isometries-of-minkowski-space`)은 q 를 지키는 함수이고 강체 운동이 아니다. 로런츠 변환의 **표준 분해**(`standard-form-of-a-lorentz-transformation`)는 강체 운동의 표준 분해와 다르다.
- 리만 기하 입문(`riemannian-geometry-intro.md`)과 겹치는 것: 여기의 등거리사상은 거리를 보존하는 함수이고 그 강의의 **리만 등거리사상**(`isometry-of-riemannian-manifolds`)은 계량을 보존하는 미분동형이다.
- 학습이론 입문(`learning-theory-intro.md`)과 겹치는 것: 그 강의의 **무늬**(`shattering-and-growth-function`)는 0/1 열이고 평면의 무늬가 아니다.

## 증명되어 번호로 인용하는 것

평면과 공간의 대칭 1단원(강체 운동)에서 증명되어 번호로 인용하는 것: `euclidean-group`의 (1)–(9) ((1) 군, 곱과 역원의 식 (2) lin 은 전사 준동형이고 핵은 평행이동 전체 (3) 평행이동의 켤레는 (I, Ax) (4) 켤레와 원점 옮기기 (5) 내부 반직곱 (6) E⁺(n) 은 지표 2 (7) 거듭제곱 (8) 교환자 (9) n = 1), `fixed-point-decomposition-of-isometries`의 (1)–(6) ((1) Im(A − I) = V^⊥ (2) 분해 (3) 유일성 (4) 고정점 ⇔ b₁ = 0 (5) 켤레에서 b₁ 은 Sb₁ (6) 거듭제곱과 위수), `isometries-as-products-of-reflections`의 (1)–(7) ((1) 기본 성질 (2) 두 점을 맞바꾸는 반사 (3) 강체 운동을 정하는 점들 (4) 초평면을 고정하는 것 (5) 켤레 (6) (i) n + 1 개 이하 (ii) 고정점이 있으면 n 개 이하 (7) 홀짝), `plane-isometries-in-matrix-form`의 (1)–(6) ((1) SO(2) 와 O(2) (2) 곱셈표 (3) 고정되는 벡터 (4) **다섯 종류** (i)–(v) (5) 행렬식 −1 인 것의 제곱과 b₁ = ½(b + Ab) (6) 행렬식 −1 인 것이 반사일 조건 (i)–(iv)), `classification-of-space-isometries`의 (1)–(5) ((1) 행렬식 −1 인 행렬의 꼴 (i)–(iii) (2) **일곱 종류** (i)–(vii) (3) 축 (4) 회전반사의 제곱 (5) 위수), `finite-isometry-group-fixes-a-point`의 (1)–(5) ((1) 일차결합 (2) 유한집합의 평균 (3) **유한 부분군은 점 하나를 고정한다** (4) O(n) 안으로 옮긴다 (5) 유한군에는 평행이동과 b₁ ≠ 0 인 원소가 없다), `space-isometry-examples`의 (1)–(4) ((1) 두 반바퀴 회전의 곱 (i)–(iii) (2) 정육면체의 위수 4, 6 인 회전반사 (3) 축 찾기 (4) 평면 찾기).

평면과 공간의 대칭 2단원(평면의 유한한 대칭)에서 증명되어 번호로 인용하는 것: `symmetry-group-of-a-figure`의 (1)–(7) ((1) 부분군 (2) 옮긴 도형 (3) 점들의 치환으로 보기와 유한성 (4) 유한 점집합의 평균은 고정된다 (5) 볼록 껍질 (6) 작은 경우 (7) 확대), `finite-rotation-groups-of-the-plane`의 (1)–(5) ((1) 원소 (2) **SO(2) 의 위수 n 인 부분군은 Cp_n 하나** (3) 포함 (4) 켤레 (5) 공간에서 한 축 둘레의 유한 회전군), `finite-subgroups-of-o2`의 (1)–(5) ((1) 원소 (2) O(2) 의 유한 부분군 (i)(ii) (3) 서로 켤레가 아니다 (4) E(2) 의 유한 부분군 (5) 추상군으로는 Cp_2 와 Dp_1 만 겹친다), `symmetries-of-regular-polygons`의 (1)–(5) ((1) 꼭짓점 (2) 꼭짓점을 움직이는 식 (3) Fig = Dp_n (4) D_n 과 동형 (5) 모든 정n각형), `plane-point-group-examples`의 (1)–(7) ((1) 평행사변형 (2) 직사각형 (3) 이등변삼각형 (4) 세 변이 다른 삼각형 (5) 바람개비 (6) 유한군이 모두 나타난다 (7) 원).

평면과 공간의 대칭 3단원(유한 회전군)에서 증명되어 번호로 인용하는 것: `poles-of-a-rotation-group`의 (1)–(5) ((1) 안정자는 순환군 (2) G 가 회전극의 집합에 작용한다 (3) 등식과 형 (4) 회전의 자리 (5) 켤레), `pole-equation`(번호 진술이 없고 표의 줄 (i)–(v) 로 인용한다. r_i ≤ N 이 가정에 있다), `cyclic-and-dihedral-rotation-groups`의 (1)–(6) ((1) ↑ 은 준동형 (2) 원소와 동형 (3) 회전극 (4) 한 직선을 지키는 군 (i)–(iii) (5) 형으로 가리기 (6) 포함과 반 칸 돌리기), `tetrahedral-rotation-group`의 (1)–(4) ((1) 내적 (2) A_σ 와 부호 (3) 원소, A₄ 와 동형 (4) 회전극), `octahedral-rotation-group`의 (1)–(5) ((1) 부호 붙은 순열행렬 48개와 24개 (2) 정육면체 (3) Ts 는 지표 2 (4) 네 대각선, S₄ 와 동형 (5) 회전극), `icosahedral-rotation-group`의 (1)–(4) ((1) 내적 (2) P, D, B 의 위수 3, 2, 5 (3) 원소 60개 (4) 이웃한 짝), `icosahedral-group-is-a5`의 (1)–(3) ((1) 회전극 (2) 위수 2, 3, 5 인 원소 15, 20, 24개 (3) A₅ 와 동형), `uniqueness-of-polyhedral-rotation-groups`의 (1)–(3) (형 (2, 3, 3), (2, 3, 4), (2, 3, 5) 이면 차례로 Ts, Os, Is 와 켤레), `classification-of-finite-rotation-groups`의 (1)–(4) ((1) **빠짐없음** (2) 겹치지 않음 (3) 켤레 ⇔ 동형 (4) E⁺(3) 의 유한 부분군), `finite-rotation-group-examples`의 (1)–(4) ((1) 각기둥 (2) 각뿔 (3) 직육면체 (4) 회전군이 모두 나타난다).

평면과 공간의 대칭 4단원(정다면체)에서 증명되어 번호로 인용하는 것: `faces-of-a-convex-polyhedron`의 (1)–(10) ((1) 노출면의 모양 (2) 꼭짓점은 극점 (3) 모서리 (4) (i) 교집합 (ii) 법선 (5) 모서리를 품는 면은 둘 (6) 면 안에서 꼭짓점을 지나는 모서리는 둘 (7) 꼭짓점마다 셋 이상 (8) 옮기기 (9) 중심과 c_F (10) 모서리의 판정), `regular-polyhedron`의 (1)–(5) ((1) 깃발은 4n₁ 개 (2) 이웃한 깃발 (3) 닮음 (4) 유형 (5) 면은 합동인 정다각형), `flags-of-a-regular-polyhedron`의 (1)–(5) ((1) 깃발을 고정하면 항등, \|Fig\| = 4n₁ (2) 반사, \|Fig⁺\| = 2n₁ (3) 안정자의 위수 q, 2, p (4) 개수 (5) 회전극), `types-of-regular-polyhedra`의 (1)–(3) ((1) 다섯 유형 (2) 회전군 (3) n₀ − n₁ + n₂ = 2), `five-regular-polyhedra`의 (1)–(4) ((1) X_D (2) 존재 (3) Fig (4) 면의 법선), `uniqueness-of-regular-polyhedra`의 (1)–(3) ((1) 표준형 (2) 닮음 ⇔ 유형이 같음 (3) 정확히 다섯), `symmetry-groups-of-regular-polyhedra`의 (1)–(4) ((1) 원소 24, 48, 120개 (2) 점대칭 (3) 거울 6, 9, 15개 (4) A₅ × ℤ₂ 는 S₅ 와 동형이 아니다), `finite-subgroups-of-o3`의 (1)–(6) ((1) K^± 와 Mx (2) 세 가지 (가)(나)(다) (3) 켤레의 판정 (4) 지표 2 인 짝 (5) 분류: 계열 일곱과 낱개 일곱 (6) 읽는 법 (i)–(iv)), `regular-polyhedra-examples`의 (1)–(4) ((1) 정육면체 안의 정사면체 (2) 정십이면체 안의 정육면체 다섯 (3) 쌍대 (4) 쌍삼각뿔).

평면과 공간의 대칭 5단원(이산군과 격자)에서 증명되어 번호로 인용하는 것: `discrete-group-of-isometries-of-rn`의 (1)–(6) ((1) 같은 말 (i)–(vi) (2) 안정자는 유한 (3) 부분군 (4) 좌표 바꾸기 (i)(ii) (5) 평행이동만 있을 때 (6) 유한군), `translation-lattice-and-point-group`의 (1)–(8) ((1) L_G 는 이산 부분군 (2) AL_G = L_G (3) G/T_G ≅ P_G (4) L_G 가 격자일 때 (i)–(iv), 점군은 유한 (5) 같은 A 의 원소 (6) 좌표 바꾸기 (7) 거꾸로 L 이 이산이고 P 가 유한하면 이산 (8) 회전 부분군), `plane-discrete-groups-by-rank`의 (1)–(5) ((1) L_G = {0} (2) 계수 0 (3) 계수 1 (4) 계수 2 (5) **평면이면 점군이 유한**), `crystallographic-restriction`의 (1)–(7) ((1) 대각합과 위수 (2) 정수행렬 (3) 평면 (4) 공간 (5) 격자를 보존하는 군 (6) 평면의 점군 열 가지 (7) 모두 나타난다), `square-and-hexagonal-lattices`의 (1)–(6) ((1) 가장 짧은 벡터가 있다 (2) 회전으로 판정 (3) 정사각 (i)–(iii) (4) 육각 (i)–(iii) (5) 겹치지 않는다 (6) 행렬), `lattices-with-a-reflection`의 (1)–(7) ((1) 두 방향 (2) 두 꼴 (3) 지표 1, 2 (4) −M (5) 정사각과 육각 (6) 꼴은 옮겨도 같다 (7) 정수행렬), `five-plane-lattice-types`의 (1)–(5) ((1) 전체 점군 (2) 다섯 유형 (3) 정사각과 육각의 반사 (4) 수직인 두 벡터 (5) 정확히 다섯), `crystallographic-point-groups-in-space`의 (1)–(5) ((1) 이산군의 점군 (2) 켤레와 딸린 회전군 (3) 회전만 있는 것 11 (4) 32 = 11 + 11 + 10 (5) 격자 ℤ³ 와 Λ 로 충분하다).

평면과 공간의 대칭 6단원(띠무늬군)에서 증명되어 번호로 인용하는 것: `frieze-group`의 (1)–(5) ((1) 판정 (2) 기준 자리로 옮기기 (3) 점군은 다섯 가지 (4) 보존되는 직선 (i)(ii) (5) 직선으로 판정), `classification-of-frieze-groups`의 (1)–(4) ((1) 일곱 군 (2) 분류 (3) 네 물음 (가)–(라) (4) 아핀 켤레로도 같다), `frieze-groups-as-abstract-groups`의 (1)–(6) ((1) ℤ (2) ℤ × ℤ₂ (3) D_∞ (4) D_∞ × ℤ₂ (5) 네 묶음 (6) 평행이동은 군 구조로 가려지지 않는다), `frieze-examples`의 (1)–(3) ((1) 두 줄의 점의 대칭 (2) 일곱 도형 (3) 모든 띠무늬군이 나타난다).

평면과 공간의 대칭 7단원(벽지군의 자료)에서 증명되어 번호로 인용하는 것: `wallpaper-group`의 (1)–(5) ((1) 격자와 점군 (2) 아핀 켤레 (3) 산술류는 불변 (4) 모든 짝이 나타난다 (5) 정수행렬 (i)–(iii)), `thirteen-arithmetic-classes`의 (1)–(5) ((1) 모형 (2) **정확히 열셋** (3) 판정 (i)–(iv) (4) 위수 3 의 둘째 판정 (5) GL₂(ℤ) 의 유한 부분군도 켤레를 빼고 열셋), `translation-part-of-a-wallpaper-group`의 (1)–(8) ((1) L, P, t_G 가 G 를 정한다 (2) 곱의 식 (3) 거꾸로 (4) 원점 옮기기 (5) 아핀 켤레의 판정 (6) 고정점과 거울 (7) Wp (i)–(v) (8) 모든 벽지군은 Wp 꼴 (i)(ii)), `wallpaper-groups-with-rotations-only`의 (1)–(2) ((1) p1, p2, p3, p4, p6 (2) Z_R), `wallpaper-groups-of-type-d1`의 (1)–(3) ((1) D1p: pm, pg (2) D1c: cm (3) 반사와 미끄럼 반사), `wallpaper-groups-of-type-d2`의 (1)–(4) ((1) D2p: pmm, pmg, pgg (2) D2c: cmm (3) 반사의 방향 (4) 중심과 거울), `wallpaper-groups-with-many-reflections`의 (1)–(6) ((1) D4: p4m, p4g (2) D6: p6m (3) D3a: p31m, D3b: p3m1 (4) 반사의 방향 (5) 중심과 거울 (6) 빠짐없음).

평면과 공간의 대칭 8단원(열일곱 벽지군)에서 증명되어 번호로 인용하는 것: `translations-from-the-group-structure`의 (1)–(4) ((1) 결정학적 군과 이산군 (2) 교환하는 원소 (3) 평행이동의 판정 (4) 동형사상은 평행이동을 평행이동으로 보낸다 (i)–(iii)), `isomorphic-crystallographic-groups`의 (1)–(5) ((1) 아핀 켤레이면 동형 (2) **동형이면 아핀 켤레**(모든 n) (3) 행렬 S (4) 격자와 점군의 짝 (5) 위수와 직교행렬 부분), `invariants-of-wallpaper-groups`의 (1)–(5) ((1) 뜻 (2) 옮기기 (3) 불변량 (4) r 의 값 (5) 모형은 서로 다르다), `seventeen-wallpaper-groups`의 (1)–(4) ((1) 분류 (2) 같은 말 (i)–(iv) (3) **정확히 열일곱** (4) 생성원), `recognizing-wallpaper-groups`의 (1)–(4) ((1) 판정표 (2) 네 겹 중심 (3) 격자의 꼴 (4) 위수가 유한한 원소가 항등원뿐인 것은 p1, pg), `wallpaper-examples`의 (1)–(4) ((1) F + L (2) 모든 벽지군이 나타난다 (3) 토막 (4) 여섯 무늬).

자주 인용되는 것: `translation-lattice-and-point-group` (1)(4)(6)(7), `plane-isometries-in-matrix-form` (3)(4)(6), `euclidean-group` (4)(7), `finite-isometry-group-fixes-a-point` (3), `finite-rotation-groups-of-the-plane` (2), `wallpaper-group` (1)(2), `translation-part-of-a-wallpaper-group` (7).

## 다루지 않은 것과 조심할 것

- **다루지 않은 것**: 공간군 230종, 비베르바흐의 첫째 정리(콤팩트 몫에서 평행이동을 얻는 것), 볼록다면체의 오일러 공식(정다면체에서만 `types-of-regular-polyhedra` (3)), 정다면체의 익숙한 정의와의 동치, 이면각과 구면기하, 오비폴드, 벽지군의 생성원과 관계로 된 표시(생성원만 있다).
- **"이산군의 점군은 유한하다"는 평면에서만 쓴다.** 공간에서는 각이 2π 의 무리수배인 나사 운동 하나가 생성하는 군이 반례이다. L_G 가 격자이면 어느 차원에서든 유한하다(`translation-lattice-and-point-group` (4)).
- L_G = {0} 이라고 이산은 아니다(무리수배 회전이 생성하는 군). 궤도 하나만 보고 이산이라 하지 않는다(`discrete-group-of-isometries-of-rn` (1)의 조건을 그대로 쓴다).
- 회전의 위수가 1, 2, 3, 4, 6 이라는 제한은 평면과 공간의 것이다. 4차원에는 위수 5 인 회전이 보존하는 격자가 있다.
- 산술류가 같아도 벽지군은 다를 수 있다(pm 과 pg). 동형이면 아핀 켤레라는 것은 L_G 가 격자일 때의 정리이고 띠무늬군에는 성립하지 않는다(p1 과 p11g).
- 뒤 강의에서 반사군이나 바일 군을 여기의 분류와 이을 때는 O(2), O(3) 의 어느 부분군인지 켤레까지 밝힌다. 추상군만으로는 Cp_2 와 Dp_1 이 가려지지 않는다.

## 출처의 잘못과 판에 따라 다른 것

- Judson, Table 12.22(p.153): 반사와 미끄럼 반사의 칸이 pmg 는 미끄럼 반사, pgg 는 둘 다로 적혀 있다. 두 줄이 바뀐 것으로 보인다(`wallpaper-groups-of-type-d2` (3): pmg 에는 반사가 있고 pgg 에는 없다). Theorem 12.23 은 증명이 없다. 연습문제 15(c)(p.156)는 반직곱에서 정규부분군의 자리를 그 책의 정의와 거꾸로 적었다.
- Kolbe–Robins, Table 2(p.5): p11m 과 p2mm 의 표시에 Table 1(p.4)에 있는 관계가 빠져 있다. Table 1 이 맞다(`frieze-groups-as-abstract-groups` 의 메모).
- Banica 는 회전극의 등식의 해마다 군을 가려내는 단계와 O(3) 의 유한 부분군의 분류를 연습으로 남긴다. 그 증명은 여기서 적은 것이다.
- 벽지군의 이름은 출처마다 다르다(pmm 과 p2mm, cmm 과 c2mm). Judson 의 c2mm 은 여기의 cmm 이다. Martelli 는 결정학적 군을 콤팩트한 몫으로 정의하므로 정리를 옮길 때 가정을 맞춰 본다.
