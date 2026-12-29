# 표기와 약속: 격자와 수의 기하

강의 `geometry-of-numbers-intro` 의 것만 모은 파일이다. 모든 강의에 통하는 약속은 [공통 문서](../conventions.md)에 있다. 글자를 새로 정할 때는 이 폴더 전체를 검색해 겹침을 확인한다.

## 강의 전체에서 지킨 것

받아들이는 사실을 새로 두지 않았고 선택(가산·의존 선택 포함)을 쓰지 않았다. 격자의 정의와 기본 성질, 민코프스키의 볼록체 정리는 수체 강의의 `lattice-in-rn` 과 그 주변을 그대로 쓴다. **ℝⁿ 의 격자는 언제나 ℝⁿ 의 기저를 담는다.** 차원이 낮은 것은 "W 의 격자"(`lattice-in-a-subspace`)라 따로 부르고, W = ℝⁿ 이면 두 정의가 같다(그 항목의 (2)). 부피는 조르당 부피이다. 노름은 늘 표준내적의 유클리드 노름이고, 다른 노름은 ‖x‖_K 처럼 첨자를 단다. 이차형식의 유수 이론 대신 힐베르트 기호로 짝수 유니모듈러 격자의 차원을 구한다. LLL 은 맞바꾸기의 횟수와 도중의 수의 크기까지만 말하고 "FP 에 속한다"고 쓰지 않는다. 암호는 바르게 풀린다는 것만 증명하고 안전성은 말하지 않는다. 다루지 않은 것은 `missing-tools.md` 의 "격자와 수의 기하" 줄.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| ℝⁿ 의 격자, W 의 격자 | $\mathfrak{L}$, $M$ | 순서격자(lattice)와 다르다. 여부피는 covol, covol_W. k = 0 이면 covol_W = 1 |
| 원소로 생성되는 부분공간, 원시 벡터 | (말로) | `lattice-in-a-subspace`, `basis-adapted-to-sublattice-flag`. 0 은 원시 벡터가 아니다 |
| 쌍대 격자 | $\mathfrak{L}^{*}$ | `dual-lattice`. 내적으로 정한 것이고 쌍대공간의 원소가 아니다 |
| 그람 행렬, 이차형식 | $A = G^TG$, $q_A$ | ℤ-기저는 G 의 **열** |
| 정수 동치, 등거리 동치 | (말로) | `gram-matrix-of-a-lattice`. 정수 동치는 GL_k(ℤ), 고유동치는 SL₂(ℤ) |
| 정수 격자·짝수 격자·유니모듈러 격자 | (말로) | `integral-and-unimodular-lattices`. 유니모듈러는 정수 격자라는 것까지 품는다. 여부피만 1 인 격자는 "여부피가 1 인 격자"라 한다 |
| 직교합 | $M_1 + M_2$, $\mathfrak{L}_1 \frown \mathfrak{L}_2$ | 뒤는 이어 붙인 벡터(⌢) |
| 근 격자 | $\mathfrak{L}(\mathrm{A}_n)$, $\mathfrak{L}(\mathrm{D}_n)$ | A_n 은 ℝ^{n+1} 의 H_n 안에 있다. D_n 은 n ≥ 2 |
| 대칭 볼록체와 그 노름 | $K$, $\lVert x\rVert_K$ | `successive-minima`. 콤팩트이고 내부가 있다 |
| 연속 최소 | $\lambda_i(K, \mathfrak{L})$, $\lambda_i(\mathfrak{L})$ | 뒤는 단위공. 고윳값 λ_i 와 섞지 않는다 |
| 가장 짧은 벡터 | (말로) | 부분공간의 격자까지 쓴다. 0 이 아닌 것 |
| n차원 단위공의 부피 | $\kappa_n$ | `volume-of-the-n-ball`. `legendre-polynomials` 의 κ_n, `volume-of-norm-body` 의 κ_{r,s} 와 다르다 |
| 에르미트 불변량과 상수 | $\gamma(\mathfrak{L})$, $\gamma_n$ | γ = λ₁²/covol^{2/n}. γ_n 은 **상한**이고 최댓값이라고 하지 않는다. γ₁–γ₄ 만 구했다 |
| 행렬의 최솟값 | $\mu(A)$ | 0 이 아닌 정수점에서 q_A 의 최솟값 |
| 가우스 축소 기저, LLL 축소 기저 | (말로) | `gauss-reduced-basis-in-the-plane`, `lll-reduced-basis`. **서로 다른 조건**이고, 그냥 "축소 기저"라 하지 않는다 |
| 이항이차형식 | $[a, b, c]$, $D(f) = 4ac - b^2$ | `reduced-binary-quadratic-forms`. 판별식의 부호를 바꾼 것. D(f) 는 주 열린집합, 양자 질의 복잡도와 글자가 겹친다 |
| 격자의 채우기 밀도 | $\delta(\mathfrak{L})$, $\delta_n$ | 격자 채우기만. 격자가 아닌 채우기의 밀도는 정하지 않았다 |
| 법 p 의 직선이 정하는 격자 | $\mathfrak{L}_{p,a}$, $\mathcal{M}_p$ | `lattices-from-lines-modulo-p` |
| 확장 해밍 부호, 구성 A | $\mathcal{H}_8$, $\mathfrak{L}_C$, $\rho(x)$ | `doubly-even-self-dual-codes`(information-theory 폴더), `construction-a`. 구성 A 에는 1/√2 이 들어 있다 |
| 차원 8 이상의 격자 | $\mathfrak{L}(\mathrm{E}_8)$, $\mathfrak{L}(\mathrm{D}_n)^{+}$, $\mathfrak{L}_{\mathcal{G}}$ | `e8-lattice`, `two-lattices-with-the-same-theta-series`, `golay-code-lattice` |
| 길이마다 센 수, 세타 급수 | $a_{\mathfrak{L}}(r)$, $\vartheta_{\mathfrak{L}}$ | r 은 노름의 **제곱**. ϑ 에는 첨자를 꼭 단다(체비쇼프 함수 ϑ) |
| 그람–슈미트 열과 계수 | $\tilde{b}_i$, $\mu_{i,j}$, $D_i$ | 길이를 1 로 만들지 않는다. 수치해석의 b̃(오차가 든 오른쪽)와 다르다. μ 하나만 쓴 것은 `learning-with-errors-encryption` 에서 감출 비트 |
| 행렬의 열이 정하는 격자, 거리 | $\mathfrak{L}(B)$, $\operatorname{dist}(t, \mathfrak{L})$ | `shortest-and-closest-vector-problems`. 부호는 ints(…), ⟨B, t, d⟩, d 는 노름의 제곱의 한도 |
| 연립 합동식의 격자 | $\mathfrak{L}_q^{\perp}(A)$, $\mathfrak{L}_q(A)$, $f_A$ | `lattices-from-linear-congruences` |
| 법 q 에서의 크기 | $\lVert c\rVert_q$ | 가장 가까운 q 의 배수까지의 거리. ℓ^q 노름이 아니다 |

## 이름

| 이름 | 비고 |
|---|---|
| 민코프스키의 둘째 정리 | 첫째는 수체 강의의 볼록체 정리. 하세–민코프스키 정리, 노름의 민코프스키 부등식과 다르다 |
| 민코프스키–흘라프카 한계 | 여기서 증명한 것은 2·2^{−n} 까지이다 |
| 크로네커 근사 정리 | `kronecker-approximation-theorem`. `kronecker-theorem`(대수적 정수)과 다르다 |
| 디리클레 동시 근사 | `dirichlet-simultaneous-approximation`. `simultaneous-approximation-in-the-rationals`(여러 절댓값)와 다르다 |
| 짧은 정수해, 오차가 있는 연립 합동식 | SIS, LWE 는 영어 약자로 한 번만 적는다 |
| 크기가 줄어든 기저, 로바스 조건, 가까운 평면 알고리즘 | 7단원. 로바스 조건의 상수는 3/4 하나로 고정했다 |

## 다른 강의가 쓸 때

- E₈ 의 에르미트 불변량 2 와 채우기 밀도 π⁴/384 는 항목의 진술이 아니라 5단원 연습문제에 있다. 인용하려면 그 자리에서 `e8-lattice` (1), (2)로 다시 구한다.
- 최대 밀도를 이루는 격자가 있다는 것(말러)은 없다. 상한 γ_n, δ_n 으로만 말한다.
