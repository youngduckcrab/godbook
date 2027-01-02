# 표기와 약속: 양자 정보와 양자 계산 입문

강의 `quantum-information-intro` 의 것만 모은 파일이다. 모든 강의에 통하는 약속은 [공통 문서](../conventions.md)에 있다.

## 강의 전체에서 지킨 것

- **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.** 상태벡터, 측정, 회로는 수학적 정의이고 "공리"라 부르는 항목이 없다. 물리 해석은 진술 밖의 설명에만 있다.
- 벡터공간은 모두 유한집합 X 위의 ℂ^X 이고, 확률은 유한 표본공간의 이산 확률공간이다.
- **내적은 첫째 자리가 선형, 둘째 자리에 켤레가 붙는다**(복소 선형대수의 약속). ⟨u|v⟩ 와 ⟨u|A|v⟩ 를 쓰지 않는다. 책의 ⟨u|v⟩ 는 여기의 ⟨v, u⟩ 이다. 책의 |x⟩ 는 e_x, |u⟩⟨v| 는 uv^* 이고, **v^* 는 혼자 쓰지 않는다**.
- 작용소의 합성 S ∘ T 는 ST 로, 항등사상은 산세리프 𝖨 로 쓴다. 이름이 정해진 게이트도 산세리프이다. 파울리 작용소를 σ 로 쓰지 않는다.
- **유니터리 사상은 내적을 보존하는 선형사상**이고 전사가 아니어도 된다(|X| < |Y| 인 ℂ^X → ℂ^Y 도 된다). 역이 있다는 것은 |X| = |Y| 일 때만 쓴다.
- **합친 레지스터의 공간은 ℂ^{X×Y}** 로 두고 번호 매기기나 크로네커 곱의 행렬을 쓰지 않는다. 벡터공간의 텐서곱과는 `joint-register` (3)의 동형사상 κ 로만 잇는다.
- **큐비트의 번호는 왼쪽이 1** 이다. **회로의 곱은 먼저 쓰는 게이트가 오른쪽**에 온다.
- **"상태"를 혼자 쓰지 않는다.** 상태벡터 또는 밀도작용소라 한다. "채널"이라 하지 않고 크라우스 족이라 한다. 작용소 사이에 부등호를 쓰지 않는다. ⊠ 를 쓰지 않는다.
- (−1)^c 와 T^c 의 지수 c 는 ℤ_2 의 원소일 수 있다(`bell-basis` 에서 정한다. T^c 는 c = 0 이면 𝖨, c = 1 이면 T).
- **"다항 시간"을 정리로 적지 않는다.** 쇼어 알고리즘은 성공 확률과 게이트의 수로 진술한다. 불 회로와 결정 나무는 항목 안의 말(직선 프로그램, 고전 알고리즘)로만 다룬다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 레지스터, 상태공간, 작용소의 성분 | $X$, $\mathbb{C}^X$, $e_x$, $T(y, x)$ | 1단원. `quantum-register`: 레지스터는 공집합이 아닌 유한집합. T(y, x) = (Te_x)(y) 로 **나가는 쪽이 먼저**이다. 정규직교 족은 첨자집합이 공집합이어도 된다 |
| 큐비트, 비트열 | $\mathbb{Z}_2$, $\mathbb{Z}_2^n$, $x_1 \cdots x_n$ | `quantum-register`. 큐비트는 레지스터 ℤ_2, n 큐비트는 ℤ_2^n. 비트열의 덧셈은 ℤ_2^n 의 덧셈이고 ⊕ 로 쓰지 않는다 |
| 계수 1 의 작용소 | $uv^*$ | `rank-one-operators`. w ↦ ⟨w, v⟩u. 행렬의 켤레전치와 달리 기호 전체가 한 이름이다 |
| 기준 측정의 확률 | $m_\psi(x)$ | `quantum-state-vector`. \|ψ(x)\|². 이산 확률의 m 과 같은 꼴이다 |
| 사영 측정, 결과의 확률, 사건의 사영 | $(P_a)_{a \in A}$, $p_\psi(a)$, $P_E$ | `projective-measurement`. 측정 뒤 상태벡터는 p_ψ(a) > 0 일 때만 있다. `observable-and-expectation` 의 P_λ 는 고유공간의 사영, P_± 는 ±1 관측량의 사영 |
| 파울리·아다마르·위상 작용소 | $\mathsf{X}, \mathsf{Y}, \mathsf{Z}, \mathsf{H}, \mathsf{S}, \mathsf{T}$, $\zeta$ | `pauli-and-hadamard-operators`. **ζ = (1 + i)/√2** 는 𝖳 의 고윳값이고 제타 함수가 아니다. 레지스터 X, 작용소 T·S 와 글꼴로 가른다 |
| 관측량, 기댓값, 분산 | $\Lambda_A$, $\mathbb{E}_\psi(A)$, $\operatorname{Var}_\psi(A)$ | `observable-and-expectation`. Λ_A 는 A 의 고윳값 전체. 폰 망골트 함수 Λ 가 아니다 |
| 텐서곱 | $u \otimes v$, $A \otimes B$, $\kappa_{X,Y}$ | 2단원. `joint-register`: (u ⊗ v)(x, y) = u(x)v(y). 유한군의 표현론 2 의 V ⊗ W 의 원소가 아니라 **ℂ^{X×Y} 의 원소**이다 |
| 되묶기, 맞바꿈 | $\rho_{QP}$, $U_\sigma$ | `joint-register` (5)(6). 밀도작용소 ρ 와 다르다. (5)(iv)부터 묶는 방법이 다른 레지스터를 같게 본다 |
| 값마다의 켤레, 켤레 작용소, 전치 | $\overline{v}$, $\overline{B}$, $B^T$ | `vector-operator-correspondence`. 기준 기저에 따라 정해진다. 수반은 B^* |
| 벡터에 대응하는 작용소, 최대로 얽힌 벡터 | $\operatorname{Op}(\psi)$, $\omega_X$ | `vector-operator-correspondence`. Op(ψ) : ℂ^Y → ℂ^X. ω_X 는 1 의 거듭제곱근 ω_n 이 아니다 |
| 한쪽을 잰 확률 | $p^X_\psi$, $p^Y_\psi$ | `partial-measurement-of-a-joint-register` |
| 제어 부정, 벨 기저 | $\mathsf{CNOT}$, $\beta_{ab}$ | `bell-basis`. 𝖢𝖭𝖮𝖳 e_{(a,b)} = e_{(a,a+b)}. **β_{ab} = (𝖷^a𝖹^b ⊗ 𝖨)β_00**: a 가 𝖷, b 가 𝖹 의 지수. 7단원의 β 는 수를 비트열로 적는 전단사이다 |
| 두 사람 놀이 | $(I, J, A, B, \pi, V)$, $p(a, b \mid i, j)$, $s_G(p)$, $d_{f,g}$, $c(G)$, $E_{ij}(p)$, $K(p)$ | 3단원. `two-player-game-strategies`, K 는 `chsh-game-classical-bound`. c(G) 는 결정적 전략의 성공 확률의 최댓값. π 는 질문의 분포이고 원주율도 치환도 아니다 |
| 양의 준정부호 작용소의 제곱근 | $\sqrt{A}$ | 4단원. `positive-semidefinite-complex-operator` (5). 선형대수 3 의 √A 는 실수 대칭행렬의 것 |
| 밀도작용소 | $\rho$, $p_\rho(a)$, $\rho_r$ | `density-operator`, `bloch-ball`. ρ_r 의 r ∈ ℝ³ 이 블로흐 벡터이다. 표현 ρ 와 다르다 |
| 부분 대각합 | $\operatorname{tr}_Y$, $\operatorname{tr}_X$, $J_k$ | `partial-trace`. **tr_Y 는 Y 를 버리고** X 의 작용소를 남긴다 |
| 크라우스 족, 측정 작용소 족 | $(K_a)$, $(M_a)$ | `general-measurement`. M_a = K_a^*K_a. 크라우스 작용소는 ℂ^X → ℂ^Z 로 나가는 레지스터가 달라도 된다 |
| 자리에 놓은 작용소 | $A_J$, $X_J$, $x^{J,w}$ | 5단원. `quantum-circuit`: J 는 서로 다른 자리의 **열**이라 순서가 뜻을 가진다 |
| 회로와 그 작용소, 크기, 거꾸로 한 회로 | $c$, $V_c$, $c^*$, $d_K$ | `quantum-circuit`. V_c 는 뒤 게이트가 왼쪽에 오는 곱. 크기는 게이트의 개수 |
| 회전 | $R_N(t)$, $R_x, R_y, R_z$ | `one-qubit-gate-decomposition`. cos(t/2)𝖨 − i sin(t/2)N. **각이 반**이다 |
| 제어된 작용소 | $C(U)$, $C_c(U)$, $C^k(U)$, $\mathsf{P}(\alpha)$ | `controlled-gates`, `multiply-controlled-gates`. C_c(U) 는 제어 비트열이 c 일 때만 U |
| 두 준위 유니터리 | $G^{[x,y]}$ | `two-level-unitary-decomposition` |
| 함수의 작용소 | $U_f$, $\Pi_f$, $O_f$ | `reversible-computation-of-functions`: U_f e_{(x,y)} = e_{(x,y+f(x))}, f 가 전단사이면 Π_f e_x = e_{f(x)}. 6단원의 O_f 는 이 U_f 이다. 1단원의 U_θ 는 전단사 θ 의 것 |
| 물음 알고리즘 | $\mathcal{Q}$, $v_f^t$, $v_f$, $p_{\mathcal{Q}}(a \mid f)$, $S_f$, $h_0, h_1$ | 6단원. `quantum-query-algorithm`. S_f 는 위상 물음, h_c = 𝖧e_c. 고전 알고리즘은 D, 답의 열은 z^D(f), 확률적이면 R |
| 아다마르 변환 | $\mathsf{H}^{\otimes n}$, $\varphi_C(z, w)$ | `hadamard-transform-on-qubits` |
| 숨은 비트열 | $s_f$, $C_f$, $d_f$ | `simon-algorithm` |
| 그로버 | $N$, $M$, $G_f$, $\theta$, $a_0, a_1$, $u$ | `grover-search-success-probability`. M 은 해의 개수, sin²θ = M/N. `quantum-search-lower-bound` 의 δ_y 는 한 점의 함수, 𝟎 은 상수 0 함수 |
| 푸리에 변환 | $\mathsf{F}_N$, $\mathsf{Q}_n$, $\operatorname{val}$, $\beta$, $f_l(x)$ | 7단원. `quantum-fourier-transform`, `quantum-fourier-transform-circuit`. **지수의 부호가 +** 이다. 첫 비트가 가장 큰 자리. ℤ_N 에서 e_j 는 e_{[j]} |
| 위상 추정 | $\Lambda_N(U)$, $E_N(U)$, $h_\theta$, $q_\theta(k)$ | `phase-estimation`. Λ_N(U) 는 관측량의 Λ_A 와 다르다 |
| 위수 찾기 | $M_a$, $w_c$, $a_j$, $m$, $N = 2^m$, $D(k)$, $p_a(k)$ | `modular-multiplication-operator`, `quantum-order-finding`. D(k) 는 어림 분모. 측정 작용소 M_a 와 글자가 같다 |
| 파울리 군 | $\mathcal{P}_n$, $\mathcal{L}_n$, $\mathsf{X}^a$, $\mathsf{Z}^b$, $\operatorname{supp}(E)$, $\operatorname{wt}(E)$ | 8단원. `pauli-group`. 𝖷^a, 𝖹^b 의 지수는 비트열이다. 𝒫_n 은 위수 4^{n+1} |
| 양자 부호, 복구 | $C$, $\mathcal{R}$, $d(C)$, $[[n, k, d]]$ | `quantum-code-and-recovery`, `knill-laflamme-condition`, `stabilizer-code-error-correction`. **C 는 부분공간**(≠ {0}). 차원이 1 이면 거리를 정하지 않는다 |
| 안정자 부호, 증후 | $C_S$, $N(S)$, $\widehat{S}$, $s(E)$, $P_s$, $T_s$ | `stabilizer-code`, `stabilizer-code-error-correction`. Ŝ 는 S 의 원소에 스칼라를 곱한 것 전체 |
| CSS 부호 | $S(C_1, C_2)$, $\operatorname{CSS}(C_1, C_2)$, $f_D$ | `css-code`. 조건은 C_2 ⊆ C_1 이다 |

## 용어

- **전역 위상만 다르다**(`quantum-state-vector`), **"A 를 잰다"**·**±1 관측량**(`observable-and-expectation`), **곱 상태벡터**·**얽힌 상태벡터**(`entangled-state-vector`), **슈미트 분해**·**슈미트 계수**(ψ = 0 이면 항이 0 개), **복제한다**·**작업 레지스터**(`no-cloning-theorem`), **결정적 전략**·**공유 난수 전략**·**양자 전략**(`two-player-game-strategies`).
- **순수하다**·**측정 뒤 밀도작용소**·**섞은 것**(`density-operator`), **버린다**·**줄인 밀도작용소**(`partial-trace`), **정제**(`purification-of-a-density-operator`), **일반 측정**·**결과를 잊은 밀도작용소**(`general-measurement`).
- **게이트**·**크기**·**𝒢 위의 회로**·**작업 큐비트로 구현한다**(`quantum-circuit`), **직선 프로그램**(`reversible-computation-of-functions` 안에서만), **"ε 안에 있다"**(`accumulation-of-gate-errors`), **"한 번 묻는다"**·**물음 문제**·**약속**·**확률 p 이상으로 푼다**(`quantum-query-algorithm`), **상수인 함수**·**균형인 함수**(`deutsch-jozsa-algorithm`), **해**(`grover-search-success-probability`).
- **"M 에 대한 가까운 분수"**(`rational-legendre-criterion`), **어림 분모**(`quantum-order-finding`), **위수에서 실패하는 밑**(`factoring-from-the-order`).
- **정정한다**·**정정할 수 있다**·**t개 이하의 오류를 정정한다**(`quantum-code-and-recovery`), **토막**(`shor-nine-qubit-code`), **독립인 생성원**(`stabilizer-code`), **증후**(`stabilizer-code-error-correction`), **스틴 부호**(`css-code`).
- **𝖢𝖭𝖮𝖳 의 둘째 큐비트**는 "표적 큐비트"(표적)라 부른다. "목표"라 하지 않는다.
- **항목 안에서만 쓰는 이름**: `two-player-game-strategies` 의 V(이기는 조건), `chsh-game-quantum-strategy` 의 A_0, A_1, B_0, B_1, `naimark-dilation` 의 V(유니터리 사상), `cnot-and-one-qubit-gates-are-universal` 의 s_n, `shor-nine-qubit-code` 의 g_s, w_s, h_m(b), F_{j,m}, P_{j,m}.
- **W 는 항목마다 다르다**: 작업 레지스터(`no-cloning-theorem`, `quantum-query-algorithm`), (𝖧 ⊗ 𝖨)𝖢𝖭𝖮𝖳(`bell-basis`), 𝖳^{-1}𝖧𝖳𝖧(`one-qubit-approximation-by-h-and-t`), 유니터리(`three-qubit-repetition-code` 의 C′ = WC). W_n 은 위수에서 실패하는 밑의 집합이다(`factoring-from-the-order`).

## 다른 강의와 겹치는 이름과 기호

- **부호 이론**: **증후**는 거기서 Hx(`syndrome`), 여기서 파울리 군의 원소 E 의 s(E). **무게**는 거기서 0 이 아닌 성분의 수(`hamming-weight`), 여기서 supp(E) 의 원소 수. **거리**는 부호어 사이의 최소 거리가 아니라 d(C). [n, k, d] 는 고전, [[n, k, d]] 는 양자. "t개 이하의 오류를 정정한다"도 두 강의에 다 있다(`error-detecting-and-correcting-capability`).
- **군의 작용과 실로우 정리**: **안정자**(`stabilizer-and-fixed-points`)는 작용의 G_x 이고, 안정자 부호의 S 는 −𝖨 를 갖지 않는 𝒫_n 의 부분군이다. **중심화·정규화 부분군**은 거기서 C_G(a), N_G(H)이고, 여기의 N(S) 는 S 의 원소 모두와 교환하는 원소 전체이며 N_{𝒫_n}(S) 와 같다(`stabilizer-code-error-correction` (1)). 군론 3 의 `centralizer-of-a-subgroup` 의 C_G(H) 에 해당한다. **받침** supp σ 는 치환의 것이다.
- **덧셈 조합론**: Stab(A) 는 집합의 안정자(`stabilizer-of-a-set`). 유한 아벨군의 푸리에 변환 f̂(`fourier-transform-on-finite-abelian-group`)은 켤레가 붙고 상수가 다르다. 𝖥_N 과의 관계는 `quantum-fourier-transform` (4), 𝖧^{⊗n} 과의 관계는 `hadamard-transform-on-qubits` (6).
- **푸리에 변환과 제타 함수**: 산세리프 𝖥 는 거기서 ℝ 위의 변환이다. **불확정성 부등식**은 둘이다. 여기의 `uncertainty-for-observables` 는 유한차원의 두 관측량, 거기의 `heisenberg-uncertainty-principle` 은 함수와 그 변환. 스펙트럼 그래프 이론의 𝖣𝖥 는 ℤ_n 의 순서쌍 위의 것이다.
- **유한군의 표현론 1·2**: **얽힘 사상**(`intertwining-map`)은 얽힌 상태벡터와 관계가 없다. 텐서곱은 `tensor-product-of-vector-spaces` 의 쌍선형 범함수의 공간이 아니라 ℂ^{X×Y}. 강의 `modules-2` 의 크로네커 곱(`tensor-product-of-free-modules`)은 행렬에 번호를 붙인 것이다.
- **선형대수 3**: `positive-semidefinite-square-root`, `singular-value-decomposition` 은 실수 전용이다. 복소수의 것은 `positive-semidefinite-complex-operator`, `schmidt-decomposition` 을 쓴다.
- **게임이론 입문·볼록집합과 선형계획법**: **놀이**와 **전략**은 거기의 전략형 게임(`strategic-form-game`)·행렬 게임(`matrix-game`)과 다르다. 두 사람이 한편이고 이득이 하나이다. **균형인 함수**는 내시 균형이나 균형 모임이 아니다.
- **소수 판정과 소인수분해**: **실패하는 밑**(`factoring-from-exponent-multiple`)은 모든 단원에 통하는 지수로 나누지 못하는 밑, 여기의 **위수에서 실패하는 밑**은 그 밑의 위수로 나누지 못하는 밑이다.
- **정수론 3**: 연분수의 판정이 둘이다. `legendre-convergent-criterion` 은 무리수, `rational-legendre-criterion` 은 유리수.
- **부분순서집합과 매트로이드·조합론과 그래프 이론**: 매트로이드의 **회로**(`circuits-of-a-matroid`), **오일러 회로**(`euler-circuit-theorem`), 전기회로망은 양자 회로와 다르다. 첨자 집합 J 를 붙인 A_J 도 라도의 정리(합집합)와 포함배제(교집합)에 있다.
- **볼록다포체와 격자점 세기**: Op_Q 는 순서다항식이다(`order-polytope`).
- **힐베르트 공간과 함수해석**: 거기의 작용소는 유계 작용소이고 노름이 있다. 여기의 작용소는 유한차원의 선형사상이며 작용소 노름을 쓰지 않는다. 유니터리 사상의 뜻은 같다.
- **오토마타·마르코프 연쇄·계산 복잡도**의 **상태**는 유한집합의 원소이고 상태벡터가 아니다. 정보이론의 **채널**은 확률의 표이다.
- **행렬군과 리 대수 입문**: `rotation-about-an-axis` 의 Rot(u, θ) 는 ℝ³ 의 회전이고 R_x(t) 는 ℂ² 의 유니터리이다. 유니터리가 정하는 ℝ³ 의 사상은 `bloch-ball` (6)에 있고 내적을 보존한다는 것까지다.
- **계산 복잡도 입문**(`computational-complexity-intro.md`): 불 **회로**(`boolean-circuit`)의 게이트는 0/1 의 셈이고, 집합 𝒢_p 는 읽는 번호가 p 이하인 게이트 전체이다. 언어의 모임 𝖯 는 위상 게이트 𝖯(α)와 글자가 같다. 신탁 튜링 기계가 언어를 **묻는다**(`oracle-turing-machine`)는 것과 여기의 "한 번 묻는다"는 다르다. 거기서는 0/1 단어의 자리마다 더하기를 ⊕ 로 쓴다. "다항 시간"은 거기서 정의되었지만 양자 회로의 다항 시간이나 BQP 는 두 강의 모두 정의하지 않았다.
- 블록 설계와 유한기하(`block-designs-and-finite-geometry.md`)와 겹치는 것: 그 강의의 **아다마르 행렬**(`hadamard-matrix`)은 성분이 1 이나 −1 이고 1/√2 을 곱하지 않는다. 𝖧𝖺𝖽_k 는 위수가 2^k 인 행렬이고 이 강의의 𝖧 와 다르다.
- 수리통계학 입문(`mathematical-statistics-intro.md`)과 겹치는 것: 베타밀도 β_{a,b}(`gamma-and-beta-densities`)는 벨 기저 β_{ab} 가 아니고, 사전밀도 ρ(`conjugate-priors`)는 밀도작용소가 아니다.
- 고전역학의 수학(`classical-mechanics-intro.md`)과 겹치는 것: 그 강의의 **상태공간**(`newton-equation-of-motion`)은 Q⌢ℝᴺ 이고 여기의 ℂ^X 가 아니다. **푸아송 괄호** {F, G} 는 함수이다.
- 리만 기하 입문(`riemannian-geometry-intro.md`)과 겹치는 것: 파울리 군 𝒫_n 과 위첨자로 적는 𝒫ⁿ(`projections-of-rank-one`)은 다르다.
- 수리금융 입문(`mathematical-finance-intro.md`)과 겹치는 것: 청구권을 **복제한다**(`arbitrage-free-price-process`)는 같은 금액을 주는 거래 전략이 있다는 말이고 상태의 복제(`no-cloning-theorem`)와 관계없다. 켈리 기준(`kelly-criterion`)의 **놀이**는 혼자 되풀이하는 내기이다.
- 함수해석(`functional-analysis.md`)과 겹치는 것: 그 강의의 **양의 작용소**와 A ≤ B, √A, |T| 는 힐베르트 공간의 유계 작용소의 것이고 "양의 작용소"는 여기의 양의 준정부호에 해당한다.

## 증명되어 번호로 인용하는 것

양자 정보와 양자 계산 입문 1단원(상태벡터와 측정)에서 증명되어 번호로 인용하는 것: `quantum-register`의 (1)–(4) ((1) ℂ^X 의 내적·기준 기저·전개 (2) 작용소의 성분: (iii) 곱 (iv) 수반 (v) 대각합 (3) 유니터리: (i) 판정 (iii) 기저의 상으로 정하기 (iv) 정규직교 족의 확장 (4) 전단사의 U_θ), `rank-one-operators`의 (1)–(7) ((1) 성분과 수반 (2) 합성 (3) 대각합 (4) Σ b_a b_a^* = 𝖨 (5) 직교사영 (i)–(vi) (6) 자기수반작용소의 스펙트럼 꼴 (7) uu^* = vv^* 인 때), `quantum-state-vector`의 (1)–(4) ((1) 확률공간 (2) 유니터리의 판정 (3) 전역 위상 (4) 정규화), `projective-measurement`의 (1)–(7) ((1) P_aP_b = o (2) 확률 (3) 되풀이 (4) 기저로 재기, 함수의 값을 재기 (5) 어느 측정으로도 구별되지 않는 것과 전역 위상 (6) 유니터리를 쓴 뒤 재기 (7) 차례로 재기), `pauli-and-hadamard-operators`의 (1)–(5) ((1) 자기수반과 유니터리 (2) 곱 (3) 𝖧 로 감싸기 (4) 작용소의 기저 (5) 위상 작용소의 거듭제곱), `observable-and-expectation`의 (1)–(4) ((1) 관측량과 사영 측정 (2) 기댓값과 분산의 계산 (3) ±1 관측량 (4) 분산이 0 인 때), `distinguishing-state-vectors`의 (1)–(3) ((1) 직교사영 하나로 잴 때 (2) 사건의 확률의 차 ≤ ‖u − v‖ (3) 확률 1 로 구별할 조건), `uncertainty-for-observables`의 (1)–(4) ((1) 교환자의 내적 (2) 더 센 부등식 (3) 불확정성 부등식 (4) 오른쪽이 0 인 때).

2단원(합친 레지스터와 얽힘)에서 증명되어 번호로 인용하는 것: `joint-register`의 (1)–(8) ((1) 벡터의 텐서곱 (2) 작용소의 텐서곱 (3) 벡터공간의 텐서곱과의 κ (4) 전단사로 옮기기 (5) 묶는 방법은 상관없다 (6) 맞바꿈과 치환 (7) 여러 인자 (8) 기준 측정은 독립), `vector-operator-correspondence`의 (1)–(4) ((1) 켤레와 전치 (2) 대응 (3) Op((A ⊗ B)ψ) = A Op(ψ)B^T (4) ω_X), `partial-measurement-of-a-joint-register`의 (1)–(4) ((1) 한쪽을 재기 (2) 양쪽을 재기 (3) 다른 쪽에서 한 일 (4) 정규직교 족으로 나뉜 벡터), `schmidt-decomposition`의 (1)–(5) ((1) 존재 (2) 계수의 유일성 (3) 노름 (4) 한쪽 고유벡터에서 만들기 (5) 반대쪽의 작용소), `entangled-state-vector`의 (1)–(4) ((1) 곱인 것의 판정 (가)–(마) (2) 인자는 전역 위상만 다르다 (3) U ⊗ V 로 옮기기 (4) 얽힌 것이 있을 조건), `bell-basis`의 (1)–(6) ((1) 𝖢𝖭𝖮𝖳 (2) 성분 (3) 벨 기저 (4) 한 큐비트의 작용소 (5) 기준 기저에서 벨 기저로. **첨자가 (b, a) 로 바뀐다** (6) 벨 기저로 재기).

3단원(얽힘의 쓰임)에서 증명되어 번호로 인용하는 것: `no-cloning-theorem`의 (1)–(4) ((1) 두 상태벡터 (2) 복제 불가능 (3) 정규직교 족은 복제된다 (4) |X| = 1), `quantum-teleportation`의 (1)–(5) ((1) 나누어 쓰기 (2) 맞음 (3) 다른 레지스터와 얽힌 큐비트 (4) 기준 측정으로 (5) 보정의 순서), `superdense-coding`의 (1)–(3) ((1) 맞음 (2) 기준 측정 (3) 넘기는 큐비트만으로는 메시지와 무관), `two-player-game-strategies`의 (1)–(4) ((1) 성공 확률 (2) 공유 난수 전략도 c(G) 이하 (3) 앞의 전략은 양자 전략 (4) 답이 ℤ_2 일 때의 E_ij), `chsh-game-classical-bound`의 (1)–(4) ((1) s_G = 1/2 + K/8 (2) 결정적이면 K = ±2 (3) CHSH 부등식 (4) c(G) = 3/4), `chsh-game-quantum-strategy`의 (1)–(4) ((1) 전략 (2) K = 2√2 (3) 확률 1/2 + √2/4 (4) 부호를 바꾼 전략), `tsirelson-bound`의 (1)–(4) ((1) 네 벡터 (2) |K| ≤ 2√2 (3) 성공 확률 (4) 등호).

4단원(밀도작용소와 일반 측정)에서 증명되어 번호로 인용하는 것: `positive-semidefinite-complex-operator`의 (1)–(5) ((1) 판정 (가)–(마) (2) 합, CAC^*, 텐서곱 (3) 값이 0 인 벡터와 핵 (4) 대각합 (5) 제곱근), `density-operator`의 (1)–(7) ((1) 섞기 (2) 측정의 확률 (3) 유니터리 (4) 순수한 것의 판정 (5) 확률이 정한다 (6) |X|^{-1}𝖨 (7) 텐서곱), `bloch-ball`의 (1)–(6) ((1) 좌표 (2) 고윳값 (3) |r| ≤ 1 (4) 경계는 순수 (5) 섞기와 재기 (6) 유니터리), `partial-trace`의 (1)–(7) ((1) A ⊗ B (2) J_k 로 쓰기 (3) 밖으로 꺼내기 (4) 짝지음으로 정해진다 (5) 줄인 밀도작용소 (6) 벡터에서 (7) 레지스터 셋), `purification-of-a-density-operator`의 (1)–(4) ((1) 있을 조건 |Y| ≥ rank ρ (2) 만들기 (3) 두 정제 (4) 순수할 때), `general-measurement`의 (1)–(6) ((1) 확률과 측정 뒤 (2) 결과를 잊기 (3) 확률은 M_a 만으로 (4) 예: 사영, 유니터리, 붙이기, 버리기, 확률로 고르기 (5) 한쪽만 재기 (6) 이어서 재기. 둘째 족은 첫째 결과와 무관하다), `naimark-dilation`의 (1)–(5) ((1) V (2) V 로 옮겨 재면 같다 (3) 유니터리로 만들기 (4) 측정 작용소 족 (5) 거꾸로), `no-signalling-theorem`의 (1)–(3) ((1) 한쪽 (2) 양쪽 (3) 놀이의 전략).

5단원(양자 회로)에서 증명되어 번호로 인용하는 것: `quantum-circuit`의 (1)–(7) ((1) A_J 의 계산 (2) 텐서곱 (3) (A_{J′})_K = A_{K∘J′} (4) 겹치지 않는 자리는 교환한다 (5) 자리의 순서 (6) 회로를 잇기·거꾸로 하기·큰 회로에 넣기·게이트를 회로로 바꾸기 (7) 작업 큐비트), `one-qubit-gate-decomposition`의 (1)–(6) ((1) R_N(t) (2) 회전의 곱의 규칙 (3) 행렬식의 절댓값 (4) 행렬식이 1 인 것 (5) e^{iα}R_zR_yR_z (6) A_1𝖷A_2𝖷A_3), `controlled-gates`의 (1)–(5) ((1) 값 (2) 곱과 수반, (iv) 회로를 제어 (3) 두 큐비트, (iv) 맞바꿈은 𝖢𝖭𝖮𝖳 셋 (4) 고유벡터 (5) 𝖢𝖭𝖮𝖳 둘과 한 큐비트 게이트 넷), `multiply-controlled-gates`의 (1)–(5) ((1) C_c(U) (2) 비트열 바꾸기 (3) 유니터리의 제곱근 (4) 제어 큐비트 줄이기 (5) 크기 ≤ 4·3^k − 6 + 2z), `two-level-unitary-decomposition`의 (1)–(5) ((1) 성질 (2) 성분 없애기 (3) N(N − 1)/2 개의 곱 (4) |X| = 1 (5) 한 자리만 다른 두 비트열), `cnot-and-one-qubit-gates-are-universal`의 (1)–(4) ((1) n = 1 (2) 두 준위 유니터리 (3) 크기 (4) 만능성), `reversible-computation-of-functions`의 (1)–(5) ((1) U_f (2) 직선 프로그램의 길이 (3) 작업 큐비트 g 개와 크기 (4) 모든 f (5) 전단사의 Π_f), `accumulation-of-gate-errors`의 (1)–(6) ((1) 성질 (2) 차례로 쓰기 (3) 자리에 놓기와 C(U) (4) 회로 (5) 확률의 차 (6) 각), `one-qubit-approximation-by-h-and-t`의 (1)–(6) ((1) W 는 회전 (2) λ/2π 는 무리수 (3) 둘째 축 (4) 반교환하는 두 축 (5) 각의 어림 (6) 한 큐비트의 어림), `approximate-universality-of-h-t-and-cnot`의 (1)(2) ((1) 근사 만능성 (2) 결과의 확률).

6단원(물음 알고리즘)에서 증명되어 번호로 인용하는 것: `quantum-query-algorithm`의 (1)–(5) ((1) O_f 와 끝 상태벡터 (2) 위상 물음 (3) 답의 열 (4) 확률적 알고리즘은 양자 알고리즘이 된다 (5) 평균), `hadamard-transform-on-qubits`의 (1)–(6) ((1) 값 (2) 유니터리 (3) 부호의 합 (4) 부분공간 (5) 𝖷^a 와 𝖹^a 를 맞바꾼다 (6) 푸리에 변환), `deutsch-jozsa-algorithm`의 (1)–(4) ((1) 진폭 (2) 물음 한 번 (3) 결정적이면 T ≥ 2^{n−1} + 1 (4) 확률적), `bernstein-vazirani-algorithm`의 (1)–(3) ((1) 물음 한 번 (2) 고전: p ≤ 2^{T−n} (3) 상수항이 있을 때: p ≤ 2^{T−1−n}), `simon-algorithm`의 (1)–(4) ((1) 한 번의 결과 (2) 되풀이와 결과에 함수 쓰기 (3) 생성하지 못할 확률 (4) 맞힐 확률), `simon-problem-classical-lower-bound`의 (1)–(3) ((1) 맞힐 확률의 위쪽 한계 (2) T ≥ 2^{n/2} (3) 결정적 알고리즘), `grover-search-success-probability`의 (1)–(4) ((1) 두 벡터 (2) 회전 (3) k = ⌊π/4θ⌋ (4) N = 4M), `quantum-search-lower-bound`의 (1)–(4) ((1) 차의 제곱의 합 ≤ 4T² (2) Np ≤ 1 + 2T√N (3) 해가 있는지 가르기 (4) 고전: Np ≤ T + 1).

7단원(푸리에 변환과 인수분해)에서 증명되어 번호로 인용하는 것: `quantum-fourier-transform`의 (1)–(6) ((1) 유니터리 (2) 두 번 쓰면 e_{−j} (3) N = 1, 2 (4) f̂ 와의 관계 (5) 자리옮김은 대각이 된다 (6) 재는 확률), `quantum-fourier-transform-circuit`의 (1)–(5) ((1) val 과 β (2) 텐서곱 (3) 회로 (4) 크기 3n² − 2n + 3⌊n/2⌋ 와 역 (5) 작은 각을 빼기), `phase-estimation`의 (1)–(7) ((1) 작용소 (2) 고유벡터 (3) q_θ(k) 의 값 (4) 가까운 k 의 확률 ≥ 4/π² (5) 먼 결과 (6) 고유벡터의 일차결합 (7) 회로), `modular-multiplication-operator`의 (1)–(5) ((1) M_a (2) 고유벡터 w_c (3) e_1 = r^{−1/2} Σ w_c (4) 기저 (5) 큐비트로), `rational-legendre-criterion`의 (1)(2) ((1) 판정 (2) 가까운 분수의 유일성과 찾기), `quantum-order-finding`의 (1)–(7) ((1) 결과의 확률 (2) 어림 분모 (3) 한 번 ≥ (4/π²)φ(r)/r (4) φ(r)/r 의 아래쪽 어림 (5) 두 번의 최소공배수 ≥ 8/π⁴ (6) 확인 (7) 회로), `factoring-from-the-order`의 (1)–(5) ((1) 합동 (2) 약수 (3) φ(n) 의 홀수 부분 (4) 2^{s−1}|W_n| ≤ φ(n) (5) 소수의 거듭제곱), `shor-factoring-algorithm`의 **(가)–(마)** ((가) 출력 (나) 한 번 ≥ 4/π⁴ (다) 되풀이 (라) 게이트의 수 (마) 소인수 하나).

8단원(양자 오류 정정)에서 증명되어 번호로 인용하는 것: `pauli-group`의 (1)–(6) ((1) 값 (2) 곱과 교환 (3) 군, 제곱, 스칼라 (4) 대각합과 기저 (5) 무게 (6) D 에만 작용하는 작용소), `quantum-code-and-recovery`의 (1)–(6) ((1) 정정한다는 것의 판정 (가)(나) (2) 이산화 (3) 잡음 뒤에 쓰기 (4) 결과를 볼 때 (5) 이어 쓰기 (6) 유니터리로 옮기기), `three-qubit-repetition-code`의 (1)–(5) ((1) 부호 (2) 𝖷 하나를 고친다 (3) 못 고치는 것 (4) C′ = WC (5) 복제가 아니다), `knill-laflamme-condition`의 (1)–(5) ((1) 동치 (가)–(다) (2) 작용소의 집합 (3) 무게 ≤ 2t (4) 거리, (ii) 2t < d (5) 1차원), `shor-nine-qubit-code`의 (1)–(5) ((1) 부호 (2) 토막의 오류 (3) 복구 (4) 1개 이하의 오류 (5) 거리 3), `stabilizer-code`의 (1)–(6) ((1) S 는 가환 (2) 사영과 차원 2^n/|S| (3) 독립인 생성원 (4) 부호와 파울리 원소 (5) 부호가 S 를 정한다 (6) 앞의 두 부호), `stabilizer-code-error-correction`의 (1)–(6) ((1) N(S) 와 Ŝ (2) 원소의 세 가지 (3) 거리 (4) 증후 (5) 고치기 (6) 다섯 큐비트), `css-code`의 (1)–(6) ((1) 조건 (2) 차원과 기저 (3) 교환하는 원소 (4) 거리 (5) 하한이 거리보다 작은 예 (6) 스틴 부호 [[7, 1, 3]]).

## 다루지 않은 것과 조심할 것

- **다루지 않은 것**: 솔로베이–키타예프 정리, 폰 노이만 엔트로피, 헬스트롬 한계, 충실도, 채널의 일반론(완전양성), 결함 허용, 진폭 증폭의 일반형, 해의 개수를 모를 때의 그로버, 적대자 방법, 양자 해밍·싱글턴 한계, 복잡도 종류, 마방진 놀이, 앙상블을 가르는 정리, 홀짝을 묻는 수.
- **근사 만능성은 어림하는 회로가 있다는 것까지다**(`approximate-universality-of-h-t-and-cnot`). 필요한 게이트의 수는 어림하지 않는다.
- **그로버는 해의 개수 M 을 알 때만** 진술했다. 반복 횟수는 ⌊π/4θ⌋ 이다.
- `quantum-order-finding` (6)의 확인은 위수의 **배수**인 것까지만 가른다.
- 거리는 차원이 2 이상인 부호에만 있다. [[n, 0]] 꼴의 부호에 거리를 쓰지 않는다.
- 실수 전용이라 이 강의에서 인용하지 않는 것: `positive-semidefinite-square-root`, `singular-value-decomposition`, `polar-decomposition`, `operator-norm`.
- `factoring-from-exponent-multiple` 은 모든 단원에 통하는 지수가 있다는 가정이라 위수 하나로는 쓸 수 없다. `factoring-from-the-order` 를 쓴다.

## 책마다 다른 것

- **내적**: Watrous 와 de Wolf 는 첫째 자리에 켤레가 붙는다. **큐비트의 번호**: Watrous 는 오른쪽이 0 이다.
- Watrous 의 그로버 반복 횟수는 반올림 꼴이다. de Wolf 의 CHSH 전략은 상태벡터((e_00 − e_11)/√2)와 각이 다르다.
- Gottesman 5쪽의 정규화 식은 켤레의 자리가 다르다(Σ E_i^*E_i = 𝖨 여야 한다). 그의 CSS 부호의 C_2 는 여기의 C_2^⊥ 이고, 거리를 N(S) ∖ S 로 적는 것은 스칼라를 무시한 것이다(여기는 N(S) ∖ Ŝ).
- Lomonaco 의 72쪽 Theorem 2 와 63쪽의 주장은 틀렸다. 쓰지 않는다.
- 쪽수와 라이선스는 `sources.md` 에 있다.
