# 특수함수 입문 (special-functions-intro)

여덟 단원, 60개 항목이다. 분야는 주로 special-functions 이고, 3단원의 앞 셋과 `sturm-comparison-theorem` 은 ordinary-differential-equations, `laplacian-eigenvalues-on-a-disc` 와 `vibrating-circular-membrane` 은 partial-differential-equations 이다.

## 강의 전체에서 지킨 것

- 받아들이는 사실 0, 선택 공리 0. 적분은 리만 적분과 이상적분뿐이고 완비성의 진술은 연속함수에 대한 평균제곱 수렴으로 적는다. 𝐋²([0, 1]) 는 7단원의 적분 작용소 T 에만 나온다.
- 코사인과 사인은 실수에서만 쓴다. 복소수에서는 exp 로 적는다. 복소수의 거듭제곱은 (1 − z)^{−a} = exp(−a Log(1 − z)) 처럼 진술에서 정한 것만 쓴다.
- **∼ 와 O 를 쓰지 않는다.** 점근식은 극한이나 상수가 있는 부등식으로 적는다.
- 함수의 이름은 로만체이다: Beta, Jcb, Lag, Hr, Leg, Cheb, J, Ai. 글자 하나짜리 P_n, L_n, H_n, T_n 으로 쓰지 않는다.

## 단원별 표기와 용어

- **1단원**: a^{\overline{n}} 은 **올림 계승**이다(막대는 기호의 일부. (a)_n 이라 쓰지 않는다). 𝖦 는 Γ 의 역수인 정함수, P 는 ℂ 에서 0 이하의 정수를 뺀 것이다(둘 다 푸리에 변환과 제타 함수 강의의 것). Beta(a, b) 는 두 변수의 실수부가 양수일 때만 쓴다. **디감마 함수** \digamma 는 P 전체에서 정의한다. γ_E 는 오일러–마스케로니 상수.
- **2단원**: ₂F₁(a, b; c; z) 는 c ∈ P 이고 급수가 수렴하는 z 에서만 쓴다. 굵은 ₂𝐅₁ 은 **정규화한 초기하급수**이고 모든 c 에서 뜻이 있다. δ = c − a − b. K(k) 는 **제1종 완전 타원적분**이고 변수는 **모듈러스** k 이다(k² 가 아니다).
- **3단원**: J 는 (0, R) 이나 (0, ∞). **J의 계수열**은 J 에서 급수가 수렴하는 실수열, **(p, q)의 방정식**은 x²y″ + x p(x) y′ + q(x) y = 0 이다. **보통점**, **확정 특이점**, **결정다항식** 𝓘(ρ), **결정방정식**과 그 실근 r, s, **프로베니우스 급수해**. 계수는 실수이다. 실근이 없는 경우는 오일러 방정식(`equation-with-a-regular-singular-point` (5)(iii))에서만 푼다. 𝓗(a, b, c) 는 (0, 1) 위의 초기하 방정식, L 은 |z| < 1 이고 |1 − z| < 1 인 영역.
- **4단원**: Jcb_n^{(α,β)}(α, β > −1), Lag_n^{(α)}(α > −1), Hr_n. **Hr_n 은 최고차계수가 2ⁿ, 가중치가 exp(−x²)** 이다. C_w(J) 와 그 내적은 `laguerre-polynomials` 에서 정한다. **올림 관계**는 매개변수를 1 올리는 미분의 식이다. η_n 은 노름이 1 인 **에르미트 함수**, 𝖥 는 푸리에 변환, C_𝟏(ℝ) 은 가중치가 1 인 공간.
- **5단원**: Hmg_n 은 세 변수의 n차 동차다항함수, Har_n 은 그 가운데 조화인 것, 𝓨_n(\mathscr{Y}_n)은 n차 **구면조화함수**의 공간이고 영함수도 든다. 𝗆(f) 는 **구면 위의 평균**(4π 로 나눈다), 𝗆_w 는 변수를 밝힌 것. Pol_N(𝕊²) 는 차수 N 이하의 다항함수를 구면으로 제한한 것, **띠 함수**는 ⟨x, u⟩ 만의 함수, 𝖸_{n,k}(−n ≤ k ≤ n)에서 k < 0 이 사인 쪽이고 모자를 쓴 것이 평균제곱 1 로 맞춘 것이다. u_k = (2k)!/(4^k (k!)²), λ_n(φ) 는 풍크–헤케 공식의 계수.
- **6단원**: 𝓒_ν(\mathcal{C}_ν)는 거듭제곱을 떼어 낸 정함수, **J_ν(x) 는 ν 가 실수이고 x > 0 일 때**만이다. 정수 차수는 ℂ 전체에서 쓴다. **(μ, ν)의 베셀 방정식**은 x²y″ + xy′ + (μx² − ν²)y = 0. 반정수 차수의 P_n(t), Q_n(t) 는 그 항목 안의 다항식이다. **베셀 적분**과 **베셀 함수의 푸아송 적분**. b_n(x) = √(π/(2x)) J_{n+1/2}(x) 이고 "구면 베셀 함수"라는 이름은 진술에 쓰지 않는다.
- **7단원**: j_{ν,n} 은 n번째 양의 영점(n ≥ 1, 0 은 세지 않는다), **이웃한 영점**, e_{ν,n} 은 정규직교 함수, 𝗄_ν 는 경계값 문제의 핵. D 는 닫힌 원판이고 고윳값의 부호는 −lap f = λf, 𝖵_λ(D) 는 그 λ 의 고유함수와 영함수의 공간이다. **막의 해**, 막의 **마디**(늘 0 인 점).
- **8단원**: **점근 전개**와 **N번째 항까지의 점근 전개**(지수 λ_n 은 순증가하는 실수), **위상 함수**, **정류점**(위상의 도함수가 0), σ = ±1 은 이계도함수의 부호. ω_ν(x) = x − νπ/2 − π/4, a_n(ν) 는 베셀 함수의 전개의 계수, β_{ν,n} = (n + ν/2 − 1/4)π. Ai 는 **에어리 함수**(ℂ 전체), A₀, A₁ 은 해의 기저, ζ = (2/3)x^{3/2}. Bi 는 정의하지 않는다.

## 번호로 인용하는 사실

- **1단원**: `rising-factorial` (1) 이어 붙이기 (2) 감마함수와의 관계 (3) $0$이 되는 경우 (4) 두 배의 길이 (5) 이항계수 (6) $n$이 커질 때 (7) 두 올림 계승의 몫. `complex-beta-function` (1) 수렴 (2) 대칭 (3) 점화식 (4) 감마함수로 쓰기 (5) 실수에서의 값과 정칙성. `other-forms-of-the-beta-integral` (1) 삼각함수 꼴과 무한구간 꼴 (2) $a + b = 1$인 경우 (3) $-1$부터 $1$까지의 꼴 (4) 사인의 거듭제곱 (5) $1/\sqrt{1 - x^4}$의 적분. `digamma-function` (1) 정칙성과 실수에서의 값 (2) 점화식 (3) 급수 (4) 반사 (5) 배가 (6) 도함수. `digamma-integral-and-special-values` (1) 적분 표시 (2) 자연수와 반정수에서의 값 (3) $\Gamma'(1)$ (4) 로그와의 비교. `bohr-mollerup-theorem` (1) 로그의 볼록 (2) 보어–몰레루프 정리 (3) 유한 단계의 어림 (4) 볼록 조건은 뺄 수 없다.
- **2단원**: `hypergeometric-series` (1) 수렴 (2) 두 급수의 관계 (3) 대칭과 도함수 (4) 매개변수에 대한 정칙성 (5) $c$가 $0$ 이하의 정수일 때 (6) 복소 이항급수 (7) 실수에서의 값. `hypergeometric-series-on-the-unit-circle` (1) 계수의 크기 (2) 닫힌 원판에서의 수렴 (3) $1$에서 커지는 경우. `hypergeometric-equation-at-zero` (1) $0$에서 정칙인 해 (2) 다항식인 해 (3) 정규화한 급수 (4) 실수에서의 꼴. `gauss-summation-theorem` (1) 가우스의 합 공식 (2) 추–방데르몽드 항등식 (3) 올림 계승과 이항계수의 합. `euler-integral-for-hypergeometric-function` (1) 오일러 적분 (2) 넓힌 함수. `pfaff-and-euler-transformations` (1) 오일러 변환 (2) 파프 변환 (3) 다항식인 경우. `pfaff-saalschutz-identity` (1) 곱의 계수로 쓴 꼴 (2) 파프–잘쉬츠 항등식. `hypergeometric-series-examples` (1) 로그 (2) 탄젠트에서 각을 되찾기 (3) 사인에서 각을 되찾기 (4) 제1종 완전 타원적분.
- **3단원**: `equation-with-a-regular-singular-point` (1) $J$의 계수열 (2) 보통점의 뜻 (3) 해와 해 공간 (4) 결정방정식의 실근 (5) 오일러 방정식 (6) 중심 옮기기. `frobenius-series-solution` (1) 대입 (2) 수렴 (3) 점화식 (4) 급수해 (5) 두 실근 (6) $0$ 근처 (7) 보통점. `second-solution-at-a-regular-singular-point` (1) 로그를 곱한 것 (2) 중근 (3) 근의 차가 자연수 (4) 기저와 크기 (5) $0$ 근처에서 유계인 해. `solutions-of-the-hypergeometric-equation` (1) $0$에서의 꼴 (2) 두 변환 (3) $0$에서의 두 해 (4) $1$에서의 두 해 (5) 한 끝의 근처에서 유계인 해. `hypergeometric-connection-formula` (1) 매개변수를 함께 움직이기 (2) 접속 공식, 정규화한 꼴 (3) 접속 공식 (4) $1$에서 커지는 크기. `logarithmic-singularity-of-the-hypergeometric-function` (1) 계수와 로그의 크기 (2) 로그 특이성 (3) 완전 타원적분 (4) $a = b = \frac{1}{2}$인 경우의 상수.
- **4단원**: `jacobi-polynomials` (1) 차수와 끝점의 값 (2) 대칭 (3) 올림 관계와 도함수 (4) 로드리그 공식 (5) 다항함수와의 적분 (6) 직교 (7) 노름 (8) 르장드르와 체비쇼프. `jacobi-differential-equation` (1) 미분방정식 (2) 초기하급수로 적기 (3) 다항식인 해 (4) 야코비 전개. `laguerre-polynomials` (1) $C_w(J)$와 내적 (2) 차수와 $0$에서의 값 (3) 올림 관계, 도함수, 미분방정식 (4) 로드리그 공식 (5) 다항함수와의 적분 (6) 직교와 노름 (7) 세 항 점화식 (8) 노름의 급수. `hermite-polynomials` (1) 차수와 대칭 (2) 도함수, 점화식, 미분방정식 (3) 로드리그 공식 (4) 다항함수와의 적분 (5) 직교와 노름 (6) 노름의 급수 (7) 라게르 다항식과의 관계. `generating-functions-of-laguerre-and-hermite-polynomials` (1) 에르미트 다항식의 생성함수 (2) 에르미트 쪽의 어림 (3) 라게르 다항식의 생성함수 (4) 라게르 쪽의 어림 (5) 고른 꼬리. `completeness-of-laguerre-and-hermite-polynomials` (1) 가장 좋은 근사 (2) 다항함수에 의한 근사 (3) 가중 평균제곱 수렴 (4) 파스발 등식 (5) 완비성 (6) 고른 수렴과의 관계. `hermite-functions` (1) 정규직교 (2) 이웃한 에르미트 함수 (3) 조화진동자의 방정식 (4) 푸리에 변환 (5) 에르미트 함수 전개.
- **5단원**: `legendre-equation-and-generating-function` (1) 르장드르 방정식 (2) 생성함수 (3) 코사인 꼴과 크기 (4) 이웃한 도함수의 차. `laplace-integral-for-legendre-polynomials` (1) 라플라스 적분 (2) 구간 안에서의 크기. `harmonic-homogeneous-polynomials` (1) 단항함수의 기저 (2) 한 단계 분해 (3) 차원 (4) 분해 (5) 동차성 (6) 직교행렬. `spherical-mean-and-rotations` (1) 선형성과 크기 (2) 양의 정부호 (3) 면적분과 구면 평균 (4) 단위벡터 옮기기 (5) 회전불변 (6) 띠 함수 (7) 반복 적분. `orthogonality-of-spherical-harmonics` (1) 차원 (2) 직교성 (3) 회전과 홀짝 (4) 구면 위의 다항식. `addition-theorem-for-spherical-harmonics` (1) 덧셈 정리 (2) 르장드르 다항식으로 만든 구면조화함수 (3) 재생 등식 (4) 크기 (5) 띠 함수 (6) 사영. `explicit-spherical-harmonics` (1) 구면조화함수 (2) 구간 위의 적분 (3) 직교성과 제곱의 평균 (4) 정규직교 기저 (5) 덧셈 정리의 명시적 꼴. `funk-hecke-formula` (1) 풍크–헤케 공식 (2) 복소수값 핵 (3) 구면 위의 다항식 (4) 계수의 크기. `completeness-of-spherical-harmonics` (1) 가장 좋은 근사 (2) 고른 근사 (3) 평균수렴 (4) 파스발 등식 (5) 완비성 (6) 고르게 수렴하는 전개.
- **6단원**: `bessel-function` (1) $\mathcal{C}_\nu$의 성질 (2) 매끄러움 (3) 정수 차수 (4) $0$ 근처 (5) 값의 어림 (6) 처음에는 양수. `bessel-differential-equation` (1) 해 (2) 론스키안과 기저 (3) $0$ 근처에서 유계인 해 (4) 1계 항 없애기. `bessel-recurrence-relations` (1) 거듭제곱을 곱해 미분하기 (2) 점화식 (3) 정수 차수 (4) 차수 $\pm\frac{1}{2}$과 $\frac{3}{2}$ (5) 반정수 차수. `bessel-generating-function` (1) 생성함수 (2) 단위원에서의 꼴 (3) 베셀 적분 (4) 합의 등식 (5) 덧셈 공식. `poisson-integral-for-bessel-functions` (1) $\mathcal{C}_\nu$의 적분 표시 (2) 베셀 함수의 푸아송 적분 (3) 모든 $x$에서의 어림 (4) $(1 - s^2)^n$의 적분. `integrals-of-bessel-functions` (1) 점화식의 적분 (2) 라플라스 적분 (3) 가우스 함수와의 적분. `plane-wave-expansion` (1) 르장드르 다항식과의 적분 (2) 계수의 크기 (3) 평면파의 전개 (4) 구면조화함수와의 평균 (5) 구면 위의 전개 (6) 제곱의 합.
- **7단원**: `sturm-comparison-theorem` (1) 영점은 흩어져 있다 (2) 비교 (3) 분리 (4) 영점의 간격 (5) 왼쪽 끝에서 방정식이 정해지지 않을 때. `zeros-of-bessel-functions` (1) 영점의 집합 (2) 부호 (3) 이웃한 영점의 간격 (4) 처음 몇 영점. `interlacing-of-bessel-zeros` (1) 엇갈림 (2) 번호까지 맞춘 꼴 (3) 영점에서의 도함수 (4) 차수가 정수만큼 다를 때. `orthogonality-of-bessel-functions` (1) 두 함수의 곱 (2) 제곱 (3) 영점에서의 직교 (4) 정규직교 집합. `green-kernel-of-the-bessel-operator` (1) 핵의 성질 (2) 경계값 문제의 해 (3) 적분 작용소. `fourier-bessel-expansion` (1) 완비성 (2) 가중치 $x$로 적은 꼴 (3) 영점의 거듭제곱의 합 (4) 고른 수렴. `laplacian-eigenvalues-on-a-disc` (1) 극좌표 (2) 고윳값 (3) 고유함수 전체 (4) 직교와 크기 (5) 가장 작은 고윳값과 부호 (6) 빠진 것이 없다. `vibrating-circular-membrane` (1) 한 진동수로 떨리는 해 (2) 에너지와 유일성 (3) 작은 진동수 (4) 마디.
- **8단원**: `asymptotic-expansion` (1) 앞부분 (2) 어림으로 쓰기 (3) 계수는 하나뿐이다 (4) 일차결합과 곱 (5) 수렴할 필요가 없다 (6) 함수를 정하지 않는다. `watson-lemma` (1) 수렴 (2) 어림 (3) 왓슨 보조정리. `laplace-method` (1) 닫힌구간 (2) 수렴 (3) 최대점이 안쪽에 있을 때 (4) 최대점이 끝점이고 도함수가 $0$일 때 (5) 최대점이 끝점이고 도함수가 $0$이 아닐 때 (6) 실수에서의 스털링 공식. `oscillatory-integral-with-an-endpoint-singularity` (1) 실수부가 양수인 지수 (2) 꼬리의 어림 (3) 순허수인 지수 (4) 프레넬 적분 (5) 끝점의 특이점. `stationary-phase` (1) 정류점이 없을 때 (2) 정류점이 하나일 때 (3) 코사인의 꼴. `bessel-function-asymptotics` (1) 첫째 항 (2) 도함수 (3) $N$번째 항까지 (4) 합이 끝나는 차수. `asymptotics-of-bessel-zeros` (1) 모든 실수 차수 (2) 번호가 맞는다 (3) 다음 항 (4) 영점에서의 값. `airy-function` (1) 방정식과 $0$에서의 값 (2) 해의 기저 (3) 절대수렴하는 적분 (4) 에어리 적분 (5) 베셀 함수로 쓰기. `airy-function-asymptotics` (1) 양수 쪽 (2) 음수 쪽 (3) 부호 (4) 영점.

## 이름과 기호의 겹침

- **𝗆**: 구면 위의 평균 𝗆(f) 와 평면 대수곡선의 중복도 𝗆_P 는 다르다. 기존의 구면 평균 M_{u,p}(ρ)(`mean-value-property-in-r3`)와는 `spherical-mean-and-rotations` (3)이 잇는다.
- **𝓨_n**: 변분법의 𝓨 는 허용함수의 집합이다. **Har, Hmg** 는 ℝ³ 의 것이다.
- **푸아송 적분**: 베셀 함수의 푸아송 적분은 J_ν 의 적분 표시이고, 원판의 푸아송 적분(`dirichlet-problem-on-a-disc`)과 관계없다. 늘 "베셀 함수의"를 붙인다.
- **베셀**: 베셀 부등식·베셀 방정식·베셀 적분·푸리에–베셀 전개는 서로 다른 것이다. **J**: 베셀 함수는 로만체 J, 3단원의 구간 J, `fourier-bessel-expansion` 의 증명에 나오는 완비화 사상은 기울임체이다.
- **마디**: 막의 마디는 늘 가만히 있는 점이다. 수치해석·열대 곡선·정렬집합의 마디와 다르다.
- **에르미트 다항식**: 확률론의 것(가중치 exp(−x²/2))이 아니다. 에르미트 보간·에르미트 행렬·에르미트 환원과 이름만 같다. **라플라스 적분**은 르장드르 다항식의 적분 표시이고, `integrals-of-bessel-functions` (2)의 라플라스 적분과 `laplace-method` 와 다르다.
- **르장드르 방정식**은 `jacobi-differential-equation` 의 α = β = 0 이다. 르장드르 기호·변환과 다르다.
- **S_N f, c_n(f), λ_n**: 전개마다 다시 정한다. `orthogonal-polynomials` (5)의 S_n f 는 구간 위의 것이다. λ_n 은 야코비 방정식의 상수, 풍크–헤케의 계수, 점근 전개의 지수로 세 번 쓴다.
- **맥마흔 전개**는 베셀 영점의 식의 별칭일 뿐이다. 맥마흔의 공식은 평면 분할의 것이다. **왓슨 보조정리**와 골턴–왓슨 과정은 사람이 다르다.
- **점근 전개·점근 안정**, **위상 함수·위상공간**, **보통점·정칙점**은 서로 관계없다. **K(k)** 와 핵 K, **P**(ℂ 의 부분집합)와 확률 P 도 다르다.
- **평면파**: 여기서는 exp(ix⟨ξ, w⟩) 이다. 특수상대성이론의 수학(`special-relativity-intro.md`)의 평면파(`electromagnetic-potential-and-plane-waves`)는 시각이 드는 전자기장이다.
- **접속 공식**(`hypergeometric-connection-formula`)은 두 점의 둘레의 해를 잇는 식이고 리만 기하 입문(`riemannian-geometry-intro.md`)의 **접속**(`connection-on-a-manifold`)과 다르다. 스투름 비교 정리는 여기의 것이고, 리만 기하의 비교 정리는 그 강의에 없다.
- 약해와 소볼레프 공간 입문(`sobolev-spaces-intro.md`): 원판의 디리클레 고윳값(`dirichlet-eigenvalues-of-a-bounded-open-set` (6))은 여기의 `laplacian-eigenvalues-on-a-disc` 와 같은 수이고, 거기의 고유벡터는 함수가 아니라 𝐇¹₀ 의 원소이다.
- 위상미분 입문(`topological-derivative-intro.md`): `eigenvalue-of-a-punctured-disc` 가 J₀, J₁ 과 j_{0,1} 을 그대로 쓴다. 그 강의의 범함수 J 와 값 j(ε) 는 베셀 함수나 영점이 아니다.

## 새로 있는 도구

- 복소 변수의 베타 함수, 디감마 함수, 보어–몰레루프 정리, 초기하급수와 가우스의 합 공식·접속 공식.
- 확정 특이점에서의 급수해와 로그가 드는 둘째 해, 스투름 비교 정리.
- 야코비·라게르·에르미트 다항식과 유계가 아닌 구간에서의 완비성, 구면조화함수의 덧셈 정리와 완비성, 푸리에–베셀 전개.
- 원판의 라플라시안의 고윳값과 원형 막의 진동.
- 왓슨 보조정리, 라플라스 방법, 정지 위상, 실수에서의 스털링 공식(`laplace-method` (6)), 베셀·에어리 함수의 점근.

## 다루지 않은 것과 조심할 것

- 다루지 않은 것: 타원함수와 세타 함수의 이론, 합류 초기하함수와 휘태커 함수, 차수가 정수인 둘째 종류의 베셀 함수의 자세한 이론, 마이어 G 함수, 둘째 종류의 르장드르 함수, q-초기하급수, 두 원판 밖으로의 접속과 스토크스 현상, 매개변수에 대해 고른 점근 전개.
- ν 의 범위가 항목마다 다르다. 영점에서의 직교는 ν > −1, 푸리에–베셀 전개는 ν ≥ 0 이다. `fourier-bessel-expansion` (4)의 점별 등식은 0 < x ≤ 1 에서이다.
- `asymptotics-of-bessel-zeros` (1)의 정수 m 은 ν 에 따라 다르다. ν > −1 이면 0, ν = −p(p 는 자연수)이면 p 이다.
- `hypergeometric-connection-formula` 는 영역 L 에서만 성립한다. (3)은 δ 가 정수가 아닐 때만이고, δ 가 정수이면 (2)의 왼쪽이 0 이 되어 접속을 주지 않는다. δ = 0 의 크기는 `logarithmic-singularity-of-the-hypergeometric-function` 에 있다.
- `green-kernel-of-the-bessel-operator` 의 경계 조건은 f(1) = 0 과 |f(x)| ≤ M√x 이다. f(0) = 0 만으로는 부족할 수 있다.
- 완비성은 저마다 자기 공간에서만 말한다: 라게르·에르미트는 C_w(J), 구면조화함수는 C(𝕊²). L² 전체의 정리로 인용하지 않는다.

## 책마다 다른 것

- 에르미트 다항식: mathlib4 는 확률론의 것(최고차계수 1)이다. 구면조화함수: Frye–Efthimiou 는 p 차원이고 3 을 넣어 읽는다. Dai–Xu 의 적분은 넓이로 나눈 평균이라 𝗆 과 같다.
- 완전 타원적분의 변수를 m = k² 로 두는 책이 있다. 올림 계승을 (a)_n 으로 쓰는 책이 대부분이다.
- Teschl 의 문제 5.31 은 J_ν 의 점근의 상수를 정하지 않고 남긴다. 그 u′ 의 둘째 항은 틀렸다(`bessel-function-asymptotics` 의 메모).
- Frye–Efthimiou 의 (4.36)은 무게가 (1 − t) 로 인쇄되어 있다(`funk-hecke-formula` 의 메모).
