---
title: 행렬 지수와 조르당 꼴
title_en: Matrix Exponential and Jordan Form
aliases: [조르당 행렬의 지수, 조르당 블록의 지수, 조르당 표준형과 행렬 지수, exponential of a Jordan matrix, matrix exponential via Jordan form]
kind: theorem
field: ordinary-differential-equations
msc: ["15A16", "15A21", "34A30"]
level: undergrad
summary: 조르당 행렬의 거듭제곱과 행렬 지수의 성분을 이항계수와 지수함수로 구하고, 조르당 블록, 대각행렬, 스칼라배 단위행렬과 멱영행렬의 합에서의 꼴을 얻는다. 닮음으로 일반 행렬의 지수를 조르당 꼴의 지수로 옮기고, 실행렬 A 에서 exp(tA) 의 각 성분이 t 의 거듭제곱, 지수함수, 코사인·사인을 곱한 함수들의 실수 일차결합이라는 것을 보인다.
requires: [mathematical-induction, real-number-arithmetic, power-of-a-real-number, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, factorial-from-zero, exponential-function, ring, ring-homomorphism, finite-sums-in-a-ring, binomial-coefficient, complex-number, complex-field, complex-conjugate, power-of-a-complex-number, complex-finite-sum, complex-series, complex-exponential-function, addition-law-of-complex-exponential, cosine-and-sine, periodicity-of-trigonometric-functions, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, eigenvalue-over-a-field, characteristic-polynomial-over-a-field, eigenvalues-of-complexified-real-matrix, jordan-block-over-a-ring, complex-jordan-normal-form, jordan-normal-form, powers-of-jordan-blocks, matrix-exponential]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "3.1절 The matrix exponential: Theorem 3.2 와 식 (3.15)–(3.16) (p.61), 식 (3.17)–(3.19) (pp.62–63), Lemma 3.3 (p.64), 실수 조르당 꼴 (3.24)–(3.29) (p.65); 3.2절 Linear autonomous first-order systems: 식 (3.31)–(3.39) (p.67), 식 (3.42) 와 그 뒤 문단 (p.70), Problem 3.9 (p.72), Problem 3.12 (p.73); 3.8절 Appendix: Jordan canonical form 의 Problem 3.45 (pp.109–110)"
    checked: original
    note: "출처는 복소 행렬을 조르당 꼴로 옮기는 Theorem 3.2(p.61)를 적고 자세한 것은 3.8절로 미룬다고 적은 뒤(p.62), 블록 대각행렬의 지수가 블록마다의 지수라는 (3.17)을 쓰고, 조르당 블록 J = αI + N 의 지수를 Lemma 3.1(교환하는 두 행렬의 exp(A + B) = exp(A)exp(B). 출처는 그 앞 문단에서 1차원의 증명을 흉내 내면 된다고 적는다)로 exp(αI)exp(N) 으로 나누어 (3.18)–(3.19)로 구한다(pp.62–63). 이 항목은 Lemma 3.1 을 쓰지 않고 (1)에서 조르당 행렬의 거듭제곱의 성분을 파스칼 규칙과 귀납법으로 구한 뒤 성분마다 급수를 더해 (2)를 얻는다. (2)의 (ii)가 (3.19)이고, 출처 3.2절의 (3.42)(p.70)는 그것을 exp(tJ) 로 적은 것이다. 출처는 (3.42) 뒤에서 모든 해가 t^j exp(αt) 꼴 항의 일차결합이라고 적는다. (6)은 실행렬에서 그 항들의 실수부와 허수부로 같은 것을 진술하고, t 의 지수가 대수적 중복도보다 작다는 것도 진술한다. 출처 3.2절은 2 × 2 실행렬이 서로 켤레인 두 고윳값을 가질 때 (3.35)–(3.39)(p.67)에서 해를 2 cos(ωt)e^{λt}Re(y u) − 2 sin(ωt)e^{λt}Im(y u) 로 적는다. (6)의 증명이 같은 방법(오일러 공식과 실수부)이다. 출처는 실행렬에 대해 실수 조르당 꼴 (3.25)–(3.26)을 적고 (3.27)의 두 행렬이 교환된다는 것을 근거로 그 블록의 지수 (3.28)–(3.29)를 적는다(p.65). 이 항목은 실수 조르당 꼴을 쓰지 않는다. 예시 '서로 켤레인 두 복소수 고윳값을 갖는 2 × 2 실행렬'의 결과가 (3.29)의 exp(R) 과 같은 꼴(부호의 자리가 다르다)이다. 예시 '크기가 3인 조르당 블록의 지수'는 (3.42)에 크기 3 과 α = −1 을 넣은 것과 같은 발상이고, Problem 3.9 (i)(p.72)의 행렬도 조르당 블록 J_2(2) 이다. 출처 3.8절의 Problem 3.45(pp.109–110)는 원판에서 해석적인 함수 f 의 멱급수를 조르당 블록 J = αI + N 에 넣은 f(J) 가 대각선 위 k번째 줄에 f^{(k)}(α)/k! 이 놓인 행렬 (3.206)이라는 것을 보이라고 한다. (2)의 (ii)는 f 가 z 에서 exp(cz) 인 함수일 때의 같은 결론이다. Problem 3.12(p.73)는 주어진 함수들이 자율 동차 연립 방정식의 해일 수 있는지를 이 절에서 찾은 해의 꼴과 비교해 묻는다. 확인 질문 '고윳값이 $2$와 $-3$인 $2 \\times 2$ 실행렬 $A$에서 $\\exp(tA)$의 각 성분은 어떤 꼴인가?'는 그 해의 꼴을 묻는다는 점에서 같은 발상이다. 출처 Lemma 3.3(p.64)의 첫 문장은 u 가 A 의 고윳값 α 의 고유벡터인 것이 u 가 exp(A) 의 고윳값 e^α 의 고유벡터인 것과 동치라고 적지만, 뒤 방향이 성립하지 않는 행렬이 있다. 반례 '지수가 단위행렬인 영이 아닌 실행렬'의 A 에서 exp(A) = I₂ 이므로 영이 아닌 모든 벡터가 exp(A) 의 고윳값 1 = exp(0) 의 고유벡터인데, ι(A) 의 고윳값은 2πi 와 −2πi 이고 0 은 A 의 고윳값이 아니다. 고윳값 α = 2πi 로 보아도 e^α = 1 이고 e₁ 은 exp(A) 의 고유벡터이지만, Ae₁ 은 둘째 성분이 2π 인 벡터이므로 e₁ 은 ι(A) 의 고유벡터가 아니다. 같은 Lemma 의 둘째 문단은 2πi 의 정수배만큼 다른 고윳값이 exp(A) 의 같은 고윳값으로 간다고 적는다."
  - ref: lebl-diffyqs
    loc: "3.8절 Matrix exponentials, 3.8.1소절 Definition 의 Theorem 3.8.2 (p.170), 3.8.2소절 Simple cases 와 Exercise 3.8.1 (pp.170–171), 3.8.3소절 General matrices (pp.171–172), 3.8.6소절 Exercises 의 Exercise 3.8.3, 3.8.6, 3.8.12 (p.175)"
    checked: original
    note: "출처는 3.8.2소절(p.170)에서 A = 3I + B(B² = 0)로 나누고 3tI 와 tB 가 교환된다는 것과 교환하는 행렬의 덧셈 법칙(출처 Theorem 3.8.2. 증명은 Exercise 3.8.6 으로 둔다)으로 e^{tA} = e^{3t}(I + tB) 를 얻는다. (3)이 같은 식을 일반의 N^p = O 에서 진술하고, 덧셈 법칙 대신 이항 전개로 증명한다. 예시 '스칼라배 단위행렬과 멱영행렬의 합'은 출처의 그 예와 같은 발상이고, 출처 Exercise 3.8.3(p.175)의 행렬도 2I 와 제곱이 0 인 행렬의 합이다. 출처는 같은 소절(p.171)에서 2 × 2 행렬이 중복도 2 인 고윳값 λ 를 가지면 A = λI 이거나 B² = 0 인 B 로 A = λI + B 라고 적고, 그것을 Exercise 3.8.1 로 둔다. (3)은 그런 A 의 지수를 준다. 출처 Exercise 3.8.12(p.175)의 (d)는 첫째 행이 (2, 1), 둘째 행이 (0, 2) 인 행렬, 곧 J_2(2) 의 n 제곱의 공식을 묻는다. (1)이 조르당 행렬의 거듭제곱의 성분을 준다. 출처는 3.8.3소절(pp.171–172)에서 A = EDE⁻¹ 이면 e^{tA} = Ee^{tD}E⁻¹ 이고 e^{tD} 는 대각성분의 지수를 늘어놓은 대각행렬이라고 적는다. (2)의 (iii)과 (4)가 그것이다. 출처는 같은 곳에서 고윳값과 고유벡터가 복소수여도 이 계산이 되며 A 가 실행렬이면 e^{tA} 가 실행렬이라 결과에는 복소수가 남지 않고 오일러 공식으로 정리할 수 있다고 적는다(p.172). (5)와 (6)이 그것을 진술한 것이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Teschl Lemma 3.3 반례 재계산). 자기 검토에서 거짓 일반 문장 6건, 출처 메모 5건, 기호 겹침 4건을 고쳤다."
added: 2026-12-02
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이다. 행렬과 성분, $I_n$, $O$, 대각행렬과 $\operatorname{diag}$, 위삼각행렬, 성분마다 옮긴 행렬 $\iota(A)$, 실행렬과 복소 행렬은 [[matrix-over-a-ring|환 위의 행렬]], 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 가역과 $Q^{-1}$은 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 것이다. 행렬의 거듭제곱 $A^m$, 행렬 지수 $\exp(A)$와 그 성분 $\exp(A)_{j,k}$, $x / m!$은 [[matrix-exponential|행렬 지수]]의 것이다. 조르당 블록 $J_p(\lambda)$, 조르당 행렬, 자리 $s_k$($s_0 = 0$), 첨수의 집합 $\Lambda$, 조르당 행렬의 대각성분의 열 $\delta$는 [[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]]의 것이다. 이항계수 $C(m, d)$는 [[binomial-coefficient|이항계수]]의 정수이고, $F$의 원소와 곱할 때는 실수로 보며 $F = \mathbb{C}$이면 [[complex-field]]의 약속대로 $\iota$로 옮겨 읽는다. 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 특성다항식 $\det(A - XI_n)$과 대수적 중복도는 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 것이다. 실수의 지수함수는 [[exponential-function|지수함수]], 복소 지수함수는 [[complex-exponential-function]], $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이다.

아래에서 "블록이 $J_{p_k}(\lambda_k)$인 조르당 행렬 $M$"은 자연수 $r$, $F$의 원소의 열 $\lambda_1, \dots, \lambda_r$, $p_1 + \cdots + p_r = n$인 자연수의 열 $p_1, \dots, p_r$로 정한, 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$인 $n \times n$ 조르당 행렬이다. 그 진술에서 $(a, i), (b, i') \in \Lambda$이고 $u = s_{a-1} + i$, $v = s_{b-1} + i'$이다. $\{1, \dots, n\}$의 모든 원소는 정확히 한 가지 방법으로 이 꼴로 쓰인다([[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]]의 (1)의 (i)). $c$는 $F$의 원소이고 $m$은 $0$ 이상인 정수이다.

1. (조르당 행렬의 거듭제곱) $M$이 블록이 $J_{p_k}(\lambda_k)$인 조르당 행렬이면, $a = b$이고 $0 \le i' - i \le m$일 때
   $$
   (M^m)_{u,v} = C(m, i' - i)\, \lambda_a^{\,m - (i' - i)}
   $$
   이고, 그 밖에는 $(M^m)_{u,v} = 0$이다.
2. (조르당 행렬의 지수) $M$이 블록이 $J_{p_k}(\lambda_k)$인 조르당 행렬이면, $a = b$이고 $i \le i'$일 때
   $$
   \exp(cM)_{u,v} = \frac{c^{\,i' - i} \exp(c\lambda_a)}{(i' - i)!}
   $$
   이고, 그 밖에는 $\exp(cM)_{u,v} = 0$이다.
   - (i) $\exp(cM)$은 위삼각행렬이고, $\{1, \dots, n\}$의 모든 $w$에서 $(w, w)$ 성분은 $\exp(c\delta_w)$이다.
   - (ii) (조르당 블록) $p$가 자연수, $\lambda \in F$이고 $i, l \in \{1, \dots, p\}$이면, $i \le l$일 때 $\exp(cJ_p(\lambda))_{i,l} = c^{\,l - i}\exp(c\lambda) / (l - i)!$이고 $l < i$일 때 $0$이다.
   - (iii) (대각행렬) $\gamma_1, \dots, \gamma_n$이 $F$의 원소의 열이면 $\exp\bigl(c\operatorname{diag}(\gamma_1, \dots, \gamma_n)\bigr) = \operatorname{diag}\bigl(\exp(c\gamma_1), \dots, \exp(c\gamma_n)\bigr)$이다.
3. (스칼라배 단위행렬과 멱영행렬의 합) $\lambda \in F$, $N \in M_{n \times n}(F)$이고 자연수 $p$에서 $N^p = O$라 하자. 그러면
   $$
   \begin{aligned}
   &(\lambda I_n + N)^m \\
   &\quad = \sum_{d=0}^{m} C(m, d)\lambda^{m-d} N^d
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &\exp\bigl(c(\lambda I_n + N)\bigr) \\
   &\quad = \exp(c\lambda) \sum_{d=0}^{p-1} \frac{c^d}{d!} N^d
   \end{aligned}
   $$
   이다. 두 합은 덧셈군 $M_{n \times n}(F)$에서의 유한 합이다.
4. (닮음) $A, Q \in M_{n \times n}(F)$, $Q$가 가역이고 $M$이 블록이 $J_{p_k}(\lambda_k)$인 조르당 행렬이며 $A = QMQ^{-1}$이면 $\exp(cA) = Q\exp(cM)Q^{-1}$이고, $\exp(cM)$의 성분은 (2)로 주어진다. $F = \mathbb{C}$이면 모든 $A$에 이런 $Q$와 $M$이 있다([[complex-jordan-normal-form|복소 조르당 표준형]]의 (1)의 (i)).
5. (실행렬을 복소수로 옮기기) $A$가 실행렬이고, 가역인 $Q \in M_{n \times n}(\mathbb{C})$와 복소수 $\lambda_k$로 정한 블록이 $J_{p_k}(\lambda_k)$인 조르당 행렬 $M$이 $\iota(A) = QMQ^{-1}$을 만족한다고 하자. 이런 $Q$와 $M$은 늘 있다([[complex-jordan-normal-form|복소 조르당 표준형]]의 (4)의 (i)). 그러면 모든 실수 $t$에서
   $$
   \iota(\exp(tA)) = Q\exp(\iota(t)M)Q^{-1}
   $$
   이다.
6. (성분의 꼴) (5)의 가정 아래, $\{1, \dots, n\}$의 $w$마다 $\delta_w$를 $M$의 $(w, w)$ 성분, $\sigma_w = \operatorname{Re}\delta_w$, $\omega_w = \operatorname{Im}\delta_w$, $h_w$를 $\iota(A)$에서 $\delta_w$의 대수적 중복도라 하자. 그러면 $\delta_w$는 $\iota(A)$의 고윳값, 곧 $A$의 특성다항식의 복소수 근이고([[eigenvalues-of-complexified-real-matrix|실행렬을 복소수로 옮긴 행렬의 고윳값]]의 (2)) $1 \le h_w \le n$이다. 또 $j, l \in \{1, \dots, n\}$마다, 실수 $\alpha_{u,v}$, $\beta_{u,v}$와 $0 \le d_{u,v} \le h_u - 1$인 정수 $d_{u,v}$($u, v \in \{1, \dots, n\}$)가 있어 모든 실수 $t$에서
   $$
   \begin{aligned}
   &\exp(tA)_{j,l} = \sum_{u=1}^{n} \sum_{v=1}^{n} t^{d_{u,v}} \\
   &\quad \cdot \exp(\sigma_u t)\bigl(\alpha_{u,v} \cos(\omega_u t) \\
   &\qquad + \beta_{u,v} \sin(\omega_u t)\bigr)
   \end{aligned}
   $$
   이다. 여기서 $t^0 = 1$이다($t = 0$일 때도).
7. (특성다항식이 완전히 인수분해되는 실행렬) $A$가 실행렬이고, 가역인 실행렬 $Q$와 실수 $\lambda_k$로 정한 블록이 $J_{p_k}(\lambda_k)$인 조르당 행렬 $M$이 $A = QMQ^{-1}$을 만족한다고 하자. 이런 $Q$와 $M$이 있는 것은 정확히 $A$의 특성다항식이 완전히 인수분해될 때이다([[jordan-normal-form|조르당 표준형]]의 (4)). 그러면 모든 실수 $t$에서 $\exp(tA) = Q\exp(tM)Q^{-1}$이고, $j, l \in \{1, \dots, n\}$마다 실수 $\alpha_{u,v}$와 $0 \le d_{u,v} \le p_k - 1$인 정수 $d_{u,v}$($u = s_{k-1} + i$)가 있어 모든 실수 $t$에서
   $$
   \begin{aligned}
   &\exp(tA)_{j,l} \\
   &\quad = \sum_{u=1}^{n} \sum_{v=1}^{n} \alpha_{u,v}\, t^{d_{u,v}} \exp(\delta_u t)
   \end{aligned}
   $$
   이다. 여기서 $\delta_u$는 $M$의 $(u, u)$ 성분이고 $A$의 고윳값이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$ and let $n$ be a natural number. Matrices and entries, $I_n$, $O$, diagonal matrices and $\operatorname{diag}$, upper triangular matrices, the entrywise transported matrix $\iota(A)$, real and complex matrices, products, invertibility and $Q^{-1}$ are as in the cited entries. Powers $A^m$ of matrices, the matrix exponential $\exp(A)$ with entries $\exp(A)_{j,k}$, and $x / m!$ are those of the entry on the matrix exponential. Jordan blocks $J_p(\lambda)$, Jordan matrices, the positions $s_k$ ($s_0 = 0$), the index set $\Lambda$ and the sequence $\delta$ of diagonal entries of a Jordan matrix are those of the entry on Jordan blocks over a ring. The binomial coefficient $C(m, d)$ is an integer; when it is multiplied by elements of $F$ it is regarded as a real number, and for $F = \mathbb{C}$ it is read through $\iota$ by the convention for complex numbers. Eigenvalues, the characteristic polynomial $\det(A - XI_n)$ and algebraic multiplicity are those over a field. The real and complex exponential functions, $\cos$ and $\sin$ are those of the cited entries.

Below, "a Jordan matrix $M$ with blocks $J_{p_k}(\lambda_k)$" means the $n \times n$ Jordan matrix with blocks $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$ in this order, determined by a natural number $r$, a sequence $\lambda_1, \dots, \lambda_r$ of elements of $F$, and a sequence $p_1, \dots, p_r$ of natural numbers with $p_1 + \cdots + p_r = n$. In those statements $(a, i), (b, i') \in \Lambda$, $u = s_{a-1} + i$ and $v = s_{b-1} + i'$; every element of $\{1, \dots, n\}$ is of this form in exactly one way. Also $c$ is an element of $F$ and $m$ is an integer $\ge 0$.

1. (Powers of a Jordan matrix) If $M$ is a Jordan matrix with blocks $J_{p_k}(\lambda_k)$, then
   $$
   (M^m)_{u,v} = C(m, i' - i)\, \lambda_a^{\,m - (i' - i)}
   $$
   when $a = b$ and $0 \le i' - i \le m$, and $(M^m)_{u,v} = 0$ otherwise.
2. (The exponential of a Jordan matrix) If $M$ is a Jordan matrix with blocks $J_{p_k}(\lambda_k)$, then
   $$
   \exp(cM)_{u,v} = \frac{c^{\,i' - i} \exp(c\lambda_a)}{(i' - i)!}
   $$
   when $a = b$ and $i \le i'$, and $\exp(cM)_{u,v} = 0$ otherwise.
   - (i) $\exp(cM)$ is upper triangular, and for every $w \in \{1, \dots, n\}$ its $(w, w)$ entry is $\exp(c\delta_w)$.
   - (ii) (Jordan blocks) If $p$ is a natural number, $\lambda \in F$ and $i, l \in \{1, \dots, p\}$, then $\exp(cJ_p(\lambda))_{i,l} = c^{\,l - i}\exp(c\lambda) / (l - i)!$ when $i \le l$ and $0$ when $l < i$.
   - (iii) (Diagonal matrices) If $\gamma_1, \dots, \gamma_n$ is a sequence of elements of $F$, then $\exp\bigl(c\operatorname{diag}(\gamma_1, \dots, \gamma_n)\bigr) = \operatorname{diag}\bigl(\exp(c\gamma_1), \dots, \exp(c\gamma_n)\bigr)$.
3. (A scalar multiple of the identity plus a nilpotent matrix) Let $\lambda \in F$, $N \in M_{n \times n}(F)$, and $N^p = O$ for a natural number $p$. Then
   $$
   \begin{aligned}
   &(\lambda I_n + N)^m \\
   &\quad = \sum_{d=0}^{m} C(m, d)\lambda^{m-d} N^d
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   &\exp\bigl(c(\lambda I_n + N)\bigr) \\
   &\quad = \exp(c\lambda) \sum_{d=0}^{p-1} \frac{c^d}{d!} N^d,
   \end{aligned}
   $$
   where both sums are finite sums in the additive group $M_{n \times n}(F)$.
4. (Similarity) If $A, Q \in M_{n \times n}(F)$, $Q$ is invertible, $M$ is a Jordan matrix with blocks $J_{p_k}(\lambda_k)$ and $A = QMQ^{-1}$, then $\exp(cA) = Q\exp(cM)Q^{-1}$, and the entries of $\exp(cM)$ are given by (2). If $F = \mathbb{C}$, every $A$ has such $Q$ and $M$.
5. (Transporting a real matrix to the complex numbers) Let $A$ be a real matrix, and suppose an invertible $Q \in M_{n \times n}(\mathbb{C})$ and a Jordan matrix $M$ with blocks $J_{p_k}(\lambda_k)$ for complex numbers $\lambda_k$ satisfy $\iota(A) = QMQ^{-1}$; such $Q$ and $M$ always exist. Then for every real $t$,
   $$
   \iota(\exp(tA)) = Q\exp(\iota(t)M)Q^{-1}.
   $$
6. (The form of the entries) Under the assumptions of (5), for each $w \in \{1, \dots, n\}$ let $\delta_w$ be the $(w, w)$ entry of $M$, $\sigma_w = \operatorname{Re}\delta_w$, $\omega_w = \operatorname{Im}\delta_w$, and let $h_w$ be the algebraic multiplicity of $\delta_w$ in $\iota(A)$. Then $\delta_w$ is an eigenvalue of $\iota(A)$, that is, a complex root of the characteristic polynomial of $A$, and $1 \le h_w \le n$. Moreover, for each $j, l \in \{1, \dots, n\}$ there are real numbers $\alpha_{u,v}$, $\beta_{u,v}$ and integers $d_{u,v}$ with $0 \le d_{u,v} \le h_u - 1$ ($u, v \in \{1, \dots, n\}$) such that for every real $t$
   $$
   \begin{aligned}
   &\exp(tA)_{j,l} = \sum_{u=1}^{n} \sum_{v=1}^{n} t^{d_{u,v}} \\
   &\quad \cdot \exp(\sigma_u t)\bigl(\alpha_{u,v} \cos(\omega_u t) \\
   &\qquad + \beta_{u,v} \sin(\omega_u t)\bigr).
   \end{aligned}
   $$
   Here $t^0 = 1$ (also when $t = 0$).
7. (Real matrices whose characteristic polynomial splits) Let $A$ be a real matrix, and suppose an invertible real matrix $Q$ and a Jordan matrix $M$ with blocks $J_{p_k}(\lambda_k)$ for real numbers $\lambda_k$ satisfy $A = QMQ^{-1}$. Such $Q$ and $M$ exist exactly when the characteristic polynomial of $A$ splits. Then $\exp(tA) = Q\exp(tM)Q^{-1}$ for every real $t$, and for each $j, l \in \{1, \dots, n\}$ there are real numbers $\alpha_{u,v}$ and integers $d_{u,v}$ with $0 \le d_{u,v} \le p_k - 1$ ($u = s_{k-1} + i$) such that for every real $t$
   $$
   \begin{aligned}
   &\exp(tA)_{j,l} \\
   &\quad = \sum_{u=1}^{n} \sum_{v=1}^{n} \alpha_{u,v}\, t^{d_{u,v}} \exp(\delta_u t),
   \end{aligned}
   $$
   where $\delta_u$ is the $(u, u)$ entry of $M$ and is an eigenvalue of $A$.
:::

## 직관

조르당 행렬은 대각선을 따라 블록이 놓이고 블록 밖은 모두 $0$입니다. 거듭제곱해도 블록끼리는 섞이지 않고, 한 블록 $\lambda I + J_p(0)$의 거듭제곱은 수의 $(\lambda + x)^m$처럼 이항 전개됩니다. $J_p(0)$을 $d$번 곱하면 $d < p$일 때 대각선보다 $d$칸 위의 줄에만 $1$이 남고 $d \ge p$일 때 영행렬이 되므로, $M^m$의 한 블록 안에서 대각선보다 $d$칸 위의 성분은 $d \le m$일 때 $C(m, d)\lambda^{m-d}$이고 $d > m$일 때 $0$입니다((1)).

이 성분을 $c^m / m!$과 곱해 $m$에 대하여 더하면 $C(m, d)/m! = 1/(d!\,(m - d)!)$이므로 합은 $\frac{c^d}{d!}\sum_{k \ge 0} \frac{(c\lambda)^k}{k!} = \frac{c^d}{d!}\exp(c\lambda)$가 됩니다((2)). 그래서 조르당 블록의 지수는 대각선에 $\exp(c\lambda)$가 놓이고, 블록의 크기가 $2$ 이상이면 그 위 줄에 $c\exp(c\lambda)$, $3$ 이상이면 그 위 줄에 $c^2\exp(c\lambda)/2$가 놓인 행렬입니다. 출처는 이것을 교환하는 두 행렬의 지수의 곱으로 얻지만, 이 항목은 그 덧셈 법칙 없이 성분을 직접 더합니다.

일반 행렬은 닮음으로 조르당 행렬로 옮기고((4)), 행렬 지수가 닮음을 지키므로 조르당 행렬의 지수를 다시 옮겨 오면 됩니다. 실행렬은 복소수로 옮겨야 조르당 꼴이 늘 있습니다. 그러나 $\exp(tA)$ 자체는 실행렬이므로, 복소수의 계산에서 실수부만 남기면 $\exp((a + bi)t) = \exp(at)(\cos(bt) + i\sin(bt))$의 실수부와 허수부, 곧 $\exp(at)\cos(bt)$와 $\exp(at)\sin(bt)$에 $t$의 거듭제곱을 곱한 함수들만 남습니다((6)). 그네의 흔들림이 $\cos(bt)$처럼 되풀이되는 동안 진폭이 $\exp(at)$를 따라 변하는($a = 0$이면 그대로인) 것과 같습니다. 고윳값의 실수부 $\sigma_u$가 진폭의 변화를, 허수부 $\omega_u$가 흔들리는 빠르기를 정하고, 고윳값이 실수이면 $\omega_u = 0$이라 흔들림이 없습니다. $t$의 거듭제곱은 크기가 $2$ 이상인 블록에서만 나타납니다.

## 증명

:::idea
조르당 행렬의 거듭제곱의 성분을 한 열씩 곱해 가며 파스칼 규칙으로 구하고, 성분마다 $c^m / m!$을 곱한 급수를 지수 급수의 꼬리로 알아본다. 일반 행렬은 닮음으로, 실행렬은 복소수로 옮긴 뒤 실수부를 취해 돌아온다.
:::

:::hint
$M$의 $v$번째 열은 $i' = 1$이면 $\lambda_b e_v$이고 $i' \ge 2$이면 $e_{v-1} + \lambda_b e_v$이다. 따라서 $(M^{m+1})_{u,v}$는 $(M^m)_{u,v-1}$과 $\lambda_b (M^m)_{u,v}$의 합이다.
:::

:::hint
$m \ge d$이면 $C(m, d) c^m \lambda^{m-d} / m! = \frac{c^d}{d!} \cdot \frac{(c\lambda)^{m-d}}{(m-d)!}$이다. $m$이 $d$부터 시작하는 급수를 다시 번호 붙이면 $\exp(c\lambda)$의 급수가 된다.
:::

:::proof
아래에서 "조르당의 ($n$)"은 [[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]], "지수의 ($n$)"은 [[matrix-exponential|행렬 지수]], "곱의 ($n$)"은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], "행렬의 ($n$)"은 [[matrix-over-a-ring|환 위의 행렬]], "유한 합의 ($n$)"은 [[finite-sums-in-a-ring|환의 유한 합]], "복소 급수의 ($n$)"은 [[complex-series|복소 급수]], "이항계수의 ($n$)"은 [[binomial-coefficient|이항계수]], "거듭제곱의 ($n$)"은 [[power-of-a-complex-number|복소수의 거듭제곱]], "조르당 표준형의 ($n$)"은 [[complex-jordan-normal-form|복소 조르당 표준형]]의 번호이다. 행렬의 성분을 취하는 함수는 덧셈군의 준동형이므로 유한 합의 (7)에 의해 행렬의 유한 합의 성분은 성분의 유한 합이다. 복소수의 실수 일차결합과 계승은 [[complex-field]]의 (2)의 (i)에 의해 실수로 계산한 뒤 $\iota$로 옮겨도 같다. 먼저 보조 사실 하나를 보인다.

**(가) 지수 급수의 꼬리.** $\eta, c \in \mathbb{C}$이고 $d$가 $0$ 이상인 정수라 하자. $0$ 이상인 정수 $m$에서 $y_m$을, $m \ge d$이면 $C(m, d)\, c^m \eta^{m-d} / m!$, $m < d$이면 $0$으로 두면, $(y_m)_{m \ge 0}$의 급수는 수렴하고 그 합은 $c^d \exp(c\eta) / d!$이다.

$m \ge d$이면 $C(m, d) \cdot d! \cdot (m - d)! = m!$이다. $1 \le d \le m - 1$이면 이항계수의 (6)이고, $d = 0$이나 $d = m$이면 이항계수의 (2)에 의해 $C(m, d) = 1$이고 $0! = 1$([[factorial-from-zero]]의 (1))이기 때문이다. 계승은 $0$이 아니므로(그 항목의 (3)) $C(m, d) / m! = 1 / \bigl(d!\,(m - d)!\bigr)$이고, 거듭제곱의 (3)의 (i)에 의해 $c^m \eta^{m-d} = c^d (c\eta)^{m-d}$이다. 따라서 $m \ge d$이면 $y_m = \frac{c^d}{d!} \cdot \frac{(c\eta)^{m-d}}{(m-d)!}$이다. $d = 0$이면 $y_m = (c\eta)^m / m!$이므로 [[complex-exponential-function|복소 지수함수]]의 정의에 의해 합은 $\exp(c\eta) = c^0 \exp(c\eta) / 0!$이다. $d \ge 1$이면 $m \ge d$에서 정해진 항 $y_m$을 1부터 다시 번호 붙인 수열은 $j$번째 항이 $\frac{c^d}{d!} \cdot \frac{(c\eta)^{j-1}}{(j-1)!}$인 수열이고, 이것은 $\bigl((c\eta)^k / k!\bigr)_{k \ge 0}$을 한 칸 옮긴 수열에 $c^d / d!$을 곱한 것이다. 복소 급수의 정의와 (5)에 의해 이 급수는 수렴하고 합은 $\frac{c^d}{d!}\exp(c\eta)$이다. 복소 급수의 (4)를 $K = d - 1$로 쓰면 $(y_m)_{m \ge 0}$의 급수도 수렴하고, 그 합은 $\sum_{m=0}^{d-1} y_m + \frac{c^d}{d!}\exp(c\eta)$이며, 앞의 합은 모든 항이 $0$이므로 $0$이다([[complex-finite-sum|복소수의 유한 합]]의 (4)).

**(1)** $m$에 대한 귀납법으로 보인다. 증명은 $F$가 $\mathbb{R}$이든 $\mathbb{C}$이든 같다. $m = 0$이면 $M^0 = I_n$이고, 조르당의 (1)의 (i)에 의해 $u = v$인 것은 정확히 $a = b$이고 $i = i'$일 때이다. 그때 $(I_n)_{u,v} = 1 = C(0, 0)\lambda_a^0$이고, 그 밖에는 $0$이며 공식도 $0$이다. $m$에서 성립한다고 하자. $M^{m+1} = M^m M$의 $v$번째 열은 곱의 (1)에 의해 $M^m$에 $M$의 $v$번째 열을 곱한 것이고, 조르당의 (3)의 (ii)에 의해 $M$의 $v$번째 열은 $i' = 1$이면 $\lambda_b e_v$, $i' \ge 2$이면 $e_{v-1} + \lambda_b e_v$이다. 곱의 (1), (2)에 의해 $i' = 1$이면 $(M^{m+1})_{u,v} = \lambda_b (M^m)_{u,v}$이고, $i' \ge 2$이면
$$
\begin{aligned}
&(M^{m+1})_{u,v} \\
&\quad = (M^m)_{u,v-1} + \lambda_b (M^m)_{u,v}
\end{aligned}
$$
이다. $i' \ge 2$이면 $v - 1 = s_{b-1} + (i' - 1)$이고 $(b, i' - 1) \in \Lambda$이다.

$a \ne b$이면 귀납 가정에 의해 $(M^m)_{u,v} = 0$이고 $(M^m)_{u,v-1} = 0$이므로 $(M^{m+1})_{u,v} = 0$이다. $a = b$라 하고 $e = i' - i$로 두자. $i' \ge 2$이면 $(M^m)_{u,v-1}$은 귀납 가정을 차이 $e - 1$로 쓴 값이다.

- $e < 0$: 두 값 모두 귀납 가정에 의해 $0$이므로 $0$이고, 공식도 $0$이다.
- $e = 0$: $(M^m)_{u,v-1}$은 차이가 $-1$이므로 $0$이고, $\lambda_a \cdot C(m, 0)\lambda_a^m = \lambda_a^{m+1} = C(m + 1, 0)\lambda_a^{m+1}$이다(이항계수의 (2)).
- $1 \le e \le m$: 이때 $i' = i + e \ge 2$이고, 값은 $C(m, e - 1)\lambda_a^{m-e+1} + \lambda_a C(m, e)\lambda_a^{m-e}$이다. 파스칼 규칙에 의해 이것은 $C(m + 1, e)\lambda_a^{m+1-e}$이다.
- $e = m + 1$: $i' \ge 2$이고, 값은 $C(m, m)\lambda_a^0 + \lambda_a \cdot 0 = 1 = C(m + 1, m + 1)\lambda_a^0$이다.
- $e > m + 1$: 두 값 모두 $0$이고 공식도 $0$이다.

따라서 $m + 1$에서도 성립한다.

**(2)** 먼저 $F = \mathbb{C}$인 경우를 보인다. 지수의 (5)에 의해 $\exp(cM)_{u,v} = \sum_{m=0}^{\infty} c^m (M^m)_{u,v} / m!$이다. $a \ne b$이거나 $i' < i$이면 (1)에 의해 모든 항이 $0$이므로 복소 급수의 (3)에 의해 합은 $0$이다. $a = b$이고 $d = i' - i \ge 0$이면 (1)에 의해 $m$번째 항은 $m \ge d$일 때 $C(m, d)c^m\lambda_a^{m-d} / m!$이고 $m < d$일 때 $0$이므로, (가)를 $\eta = \lambda_a$로 쓰면 합은 $c^d \exp(c\lambda_a) / d!$이다.

$F = \mathbb{R}$이면 조르당의 (6)의 (ii)에 의해 $\iota(M)$은 블록이 $J_{p_k}(\iota(\lambda_k))$인 조르당 행렬이고 자리와 $\Lambda$는 $M$의 것과 같다. 지수의 (3)과 행렬의 (6)의 (ii)에 의해 $\iota(\exp(cM)) = \exp(\iota(cM)) = \exp(\iota(c)\iota(M))$이다. 방금 보인 것에 의해, $a = b$이고 $d = i' - i \ge 0$이면 그 $(u, v)$ 성분은 $\iota(c)^d \exp(\iota(c)\iota(\lambda_a)) / d!$이고, 거듭제곱의 (5), 복소 지수함수의 (2), [[complex-field]]의 (2)의 (i)에 의해 이것은 $\iota\bigl(c^d\exp(c\lambda_a) / d!\bigr)$이다. 그 밖의 성분은 $0 = \iota(0)$이다. $\iota$는 단사이므로 $\exp(cM)$의 성분이 공식과 같다.

(i) $w > w'$이라 하고 $w = s_{a-1} + i$, $w' = s_{b-1} + i'$으로 쓰자(조르당의 (1)의 (i)). $a \ne b$이면 (2)에 의해 $(w, w')$ 성분은 $0$이다. $a = b$이면 $s_{a-1} + i > s_{a-1} + i'$이므로 $i > i'$이고, 역시 $(w, w')$ 성분은 $0$이다. $w = w'$이면 $a = b$, $i = i'$이므로 성분은 $c^0 \exp(c\lambda_a) / 0! = \exp(c\lambda_a)$이고, $\delta$의 정의에 의해 $\delta_w = \lambda_a$이다.

(ii) 조르당의 (4)의 (i)에 의해 $J_p(\lambda)$는 $r = 1$, $p_1 = p$, $\lambda_1 = \lambda$인 조르당 행렬이고 $s_0 = 0$이므로 $u = i$, $v = l$이다.

(iii) 조르당의 (4)의 (ii)에 의해 $\operatorname{diag}(\gamma_1, \dots, \gamma_n)$은 $r = n$, 모든 $p_k = 1$, $\lambda_k = \gamma_k$인 조르당 행렬이다. 이때 $s_k = k$이고 $\Lambda$의 원소는 $(k, 1)$뿐이므로 $u = a$, $v = b$이다. 따라서 $\exp(cM)$의 $(a, b)$ 성분은 $a = b$이면 $\exp(c\gamma_a)$, $a \ne b$이면 $0$이다.

**(3)** 이항 전개를 보인다. $F = \mathbb{R}$이면 [[powers-of-jordan-blocks|조르당 블록의 거듭제곱]]의 (2)의 행렬에 관한 문장이다. $F = \mathbb{C}$이면 $m$에 대한 귀납법으로 보인다. $m = 0$이면 양쪽 모두 $I_n$이다. $m$에서 성립하면, 오른쪽에 행렬을 곱하는 함수는 덧셈군의 준동형이므로(곱의 (4)) 유한 합의 (7)에 의해
$$
\begin{aligned}
&(\lambda I_n + N)^{m+1} \\
&\quad = \sum_{d=0}^{m} C(m, d)\lambda^{m-d} N^d(\lambda I_n + N) \\
&\quad = \sum_{d=0}^{m} C(m, d)\lambda^{m+1-d} N^d \\
&\qquad + \sum_{d=0}^{m} C(m, d)\lambda^{m-d} N^{d+1}
\end{aligned}
$$
이다. 둘째 줄은 곱의 (4)와 지수의 (1)의 (i)이다. 첫째 합에 $d = m + 1$의 항을 붙이고(그 항은 이항계수의 (2)에 의해 $C(m, m + 1) = 0$이므로 $O$), 둘째 합의 첨자를 유한 합의 (5)로 하나 옮긴 뒤 $d = 0$의 항($C(m, -1) = 0$이므로 $O$)을 붙이면, 두 합은 모두 $d = 0$부터 $m + 1$까지의 합이고 $d$번째 항은 각각 $C(m, d)\lambda^{m+1-d}N^d$, $C(m, d - 1)\lambda^{m+1-d}N^d$이다. 유한 합의 (6)으로 항마다 더하고 파스칼 규칙을 쓰면 $\sum_{d=0}^{m+1} C(m + 1, d)\lambda^{m+1-d}N^d$이다.

지수를 보인다. 먼저 $F = \mathbb{C}$라 하자. 지수의 (8)의 첫 문장에 의해 $d \ge p$이면 $N^d = O$이다. $u, v \in \{1, \dots, n\}$을 고정하고, $d \in \{0, \dots, p - 1\}$과 $0$ 이상인 정수 $m$마다 $y^{(d)}_m$을, $m \ge d$이면 $C(m, d)c^m\lambda^{m-d}(N^d)_{u,v} / m!$, $m < d$이면 $0$으로 두자. 이항 전개와 지수의 (5)에 의해 $\exp(c(\lambda I_n + N))_{u,v}$는 $m$번째 항이 $c^m \sum_{d=0}^{m} C(m, d)\lambda^{m-d}(N^d)_{u,v} / m!$인 급수의 합이다. 이 항은 $\sum_{d=0}^{p-1} y^{(d)}_m$과 같다. $m \ge p - 1$이면 $d \ge p$인 항이 $0$이고, $m < p - 1$이면 $m < d \le p - 1$인 $y^{(d)}_m$이 $0$이기 때문이다(유한 합의 (4)로 쪼갠다). (가)에 의해 $y^{(d)}_m$의 급수는 수렴하고 합은 $(N^d)_{u,v}\, c^d \exp(c\lambda) / d!$이다. 복소 급수의 (5)를 $d$에 대한 귀납법으로 쓰면 유한 개의 수렴하는 급수의 항마다의 합의 급수는 합들의 합으로 수렴하므로,
$$
\begin{aligned}
&\exp(c(\lambda I_n + N))_{u,v} \\
&\quad = \sum_{d=0}^{p-1} \frac{c^d \exp(c\lambda)}{d!} (N^d)_{u,v}
\end{aligned}
$$
이고, 이것은 오른쪽 행렬의 $(u, v)$ 성분이다. $F = \mathbb{R}$이면 행렬의 (6)의 (ii)와 지수의 (1)의 (v)에 의해 $\iota(c(\lambda I_n + N)) = \iota(c)(\iota(\lambda)I_n + \iota(N))$이고 $\iota(N)^p = \iota(N^p) = O$이므로, 지수의 (3)과 방금 보인 것에 의해 $\iota\bigl(\exp(c(\lambda I_n + N))\bigr) = \exp(\iota(c)\iota(\lambda))\sum_{d=0}^{p-1} \frac{\iota(c)^d}{d!}\iota(N)^d$이다. (2)의 실수의 경우와 같은 근거로 이것은 오른쪽 실행렬을 $\iota$로 옮긴 것이고, $\iota$는 단사이다(행렬의 (6)의 (iv)).

**(4)** 곱의 (4)에 의해 $cA = c(QMQ^{-1}) = Q(cM)Q^{-1}$이므로 지수의 (7)에 의해 $\exp(cA) = Q\exp(cM)Q^{-1}$이다.

**(5)** 지수의 (3)과 행렬의 (6)의 (ii)에 의해 $\iota(\exp(tA)) = \exp(\iota(tA)) = \exp(\iota(t)\iota(A)) = \exp(\iota(t)QMQ^{-1})$이고, (4)를 $F = \mathbb{C}$, $c = \iota(t)$로 쓰면 이것은 $Q\exp(\iota(t)M)Q^{-1}$이다.

**(6)** $\delta_w = \lambda_a$($w = s_{a-1} + i$)이므로 조르당 표준형의 (3)의 (ii)를 $F = \mathbb{C}$, $\iota(A)$에 쓰면 $\delta_w$는 $\iota(A)$의 고윳값이다. [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 (7)과 그 (ii)에 의해 $1 \le h_w \le n$이다. 조르당 표준형의 (3)의 (iii)과 (2)의 (ii)에 의해 $h_w$는 $\lambda_k = \lambda_a$인 $k$의 $p_k$를 더한 것, 곧 $k$번째 항이 $\lambda_k = \lambda_a$일 때 $p_k$이고 아닐 때 $0$인 정수의 열의 합이다. 이 열의 $a$번째 항은 $p_a$이고 모든 항이 $0$ 이상이므로, [[splitting-and-shifting-finite-sums]]의 (1)로 $a$번째 항을 떼어 내고 [[linearity-and-order-of-finite-sums]]의 (6)을 쓰면 $p_a \le h_w$이다.

$j$, $l$을 고정하고 $t$를 실수라 하자. $E = \exp(\iota(t)M)$으로 두면 (5)와 곱의 정의, 유한 합의 (9)에 의해 $\iota(\exp(tA)_{j,l}) = (QEQ^{-1})_{j,l} = \sum_{u=1}^{n}\sum_{v=1}^{n} q_{j,u}(Q^{-1})_{v,l}E_{u,v}$이다. 환 $\mathbb{C}$의 유한 합은 빈 합이 $0$이고 끝항을 떼는 규칙이 같으므로(유한 합의 (1), (2)와 복소수의 유한 합의 (2)) 복소수의 유한 합과 같고, 복소수의 유한 합의 (1)에 의해 실수부는 실수부의 합이다. [[complex-field]]의 (2)의 (ii)에 의해 $\operatorname{Re}\iota(x) = x$이므로
$$
\begin{aligned}
&\exp(tA)_{j,l} \\
&\quad = \sum_{u=1}^{n}\sum_{v=1}^{n} \operatorname{Re}\bigl(q_{j,u}(Q^{-1})_{v,l}E_{u,v}\bigr)
\end{aligned}
$$
이다. 오른쪽은 실수의 유한 합이다(유한 합의 (10)). $u = s_{a-1} + i$, $v = s_{b-1} + i'$이라 하자. $a \ne b$이거나 $i' < i$이면 (2)에 의해 $E_{u,v} = 0$이므로 그 항은 $0$이다. 이때 $d_{u,v} = 0$, $\alpha_{u,v} = \beta_{u,v} = 0$으로 두면 진술의 항도 $0$이다. $a = b$이고 $i \le i'$이면 $d_{u,v} = i' - i$로 두자. $0 \le d_{u,v} \le p_a - 1 \le h_u - 1$이다. (2)와 거듭제곱의 (5)에 의해 $E_{u,v} = \iota(t^{d_{u,v}})\, z / d_{u,v}!$이고 $z = \exp(\iota(t)\delta_u)$이다. $\kappa = q_{j,u}(Q^{-1})_{v,l} / d_{u,v}!$로 두면 $\kappa$는 $t$에 기대지 않고, [[complex-field]]의 (2)의 (ii)와 [[complex-number]]의 (2)에 의해
$$
\begin{aligned}
&\operatorname{Re}\bigl(\iota(t^{d_{u,v}})\,\kappa z\bigr) \\
&\quad = t^{d_{u,v}}\bigl(\operatorname{Re}\kappa \operatorname{Re} z - \operatorname{Im}\kappa \operatorname{Im} z\bigr)
\end{aligned}
$$
이다. $\operatorname{Re}(\iota(t)\delta_u) = \sigma_u t$, $\operatorname{Im}(\iota(t)\delta_u) = \omega_u t$이므로 [[cosine-and-sine|코사인과 사인]]의 (5)에 의해 $\operatorname{Re} z = \exp(\sigma_u t)\cos(\omega_u t)$, $\operatorname{Im} z = \exp(\sigma_u t)\sin(\omega_u t)$이다. 따라서 $\alpha_{u,v} = \operatorname{Re}\kappa$, $\beta_{u,v} = -\operatorname{Im}\kappa$로 두면 그 항은 진술의 항과 같다.

**(7)** 조르당 표준형의 (4)의 (iii)에 의해 이런 $Q$, $M$이 있는 것은 [[jordan-normal-form|조르당 표준형]]의 (4)의 조건과 같고, 그것은 특성다항식이 완전히 인수분해되는 것이다. (4)를 $F = \mathbb{R}$, $c = t$로 쓰면 $\exp(tA) = Q\exp(tM)Q^{-1}$이다. 곱의 정의와 유한 합의 (9)에 의해 $\exp(tA)_{j,l} = \sum_{u=1}^{n}\sum_{v=1}^{n} q_{j,u}(Q^{-1})_{v,l}\exp(tM)_{u,v}$이고, (2)에 의해 $\exp(tM)_{u,v}$는 $a = b$, $i \le i'$이면 $t^{i'-i}\exp(\lambda_a t) / (i' - i)!$, 아니면 $0$이다. 앞의 경우 $\alpha_{u,v} = q_{j,u}(Q^{-1})_{v,l} / (i' - i)!$, $d_{u,v} = i' - i \le p_a - 1$로, 뒤의 경우 $\alpha_{u,v} = 0$, $d_{u,v} = 0$으로 두면 된다. $\delta_u = \lambda_a$는 조르당 표준형의 (3)의 (ii)를 $F = \mathbb{R}$로 쓰면 $A$의 고윳값이다.
:::

## 예시와 반례

:::example[크기가 3인 조르당 블록의 지수]
$J_3(-1)$을 실행렬로 보고 실수 $t$에 대하여 (2)의 (ii)를 $c = t$, $\lambda = -1$로 쓰면 $(i, l)$ 성분은 $i \le l$일 때 $t^{l-i}\exp(-t) / (l - i)!$입니다. 따라서
$$
\begin{aligned}
&\exp(tJ_3(-1)) \\
&\quad = \exp(-t)\begin{pmatrix} 1 & t & t^2/2 \\ 0 & 1 & t \\ 0 & 0 & 1 \end{pmatrix}
\end{aligned}
$$
입니다. 대각선 위 첫 줄에는 $t\exp(-t)$, 그 위 줄에는 $t^2\exp(-t)/2$가 놓입니다.
:::

:::example[스칼라배 단위행렬과 멱영행렬의 합]
$$
A = \begin{pmatrix} 2 & 0 & 0 \\ 1 & 2 & 0 \\ 0 & 3 & 2 \end{pmatrix} = 2I_3 + N,
$$
$$
N = \begin{pmatrix} 0 & 0 & 0 \\ 1 & 0 & 0 \\ 0 & 3 & 0 \end{pmatrix}
$$
으로 둡니다. $N^2$의 성분 가운데 $0$이 아닌 것은 $(3, 1)$ 성분 $N_{3,2}N_{2,1} = 3$뿐이고, $N^3 = N^2N$의 셋째 행은 $3$에 $N$의 첫째 행 $(0, 0, 0)$을 곱한 것이므로 $N^3 = O$입니다. (3)을 $c = t$, $\lambda = 2$, $p = 3$으로 쓰면
$$
\begin{aligned}
&\exp(tA) \\
&\quad = \exp(2t)\begin{pmatrix} 1 & 0 & 0 \\ t & 1 & 0 \\ 3t^2/2 & 3t & 1 \end{pmatrix}
\end{aligned}
$$
입니다. $(3, 1)$ 성분은 $\exp(2t)\,t^2 \cdot 3/2$입니다.
:::

:::example[서로 켤레인 두 복소수 고윳값을 갖는 2 × 2 실행렬]
실수 $a$, $b$에 대하여
$$
A = \begin{pmatrix} a & -b \\ b & a \end{pmatrix},
$$
$$
Q = \begin{pmatrix} 1 & 1 \\ -i & i \end{pmatrix}, \quad Q' = \frac{1}{2}\begin{pmatrix} 1 & i \\ 1 & -i \end{pmatrix}
$$
로 두고 $\lambda = a + bi$라 합니다. 곱을 계산하면 $QQ' = I_2$이므로 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)에 의해 $Q$는 가역이고 $Q^{-1} = Q'$입니다. 또 $M = \operatorname{diag}(\lambda, \overline{\lambda})$이면 $QMQ^{-1}$의 $(1, 1)$ 성분은 $(\lambda + \overline{\lambda})/2 = a$, $(1, 2)$ 성분은 $i(\lambda - \overline{\lambda})/2 = -b$, $(2, 1)$ 성분은 $-i(\lambda - \overline{\lambda})/2 = b$, $(2, 2)$ 성분은 $a$이므로 $\iota(A) = QMQ^{-1}$입니다. $M$은 크기가 $1$인 블록 두 개의 조르당 행렬입니다.

실수 $t$에서 $z = \exp(\iota(t)\lambda)$로 두면 [[complex-exponential-function|복소 지수함수]]의 (4)에 의해 $\exp(\iota(t)\overline{\lambda}) = \overline{z}$이므로([[complex-conjugate]]의 (2), (4)에 의해 $\overline{\iota(t)\lambda} = \iota(t)\overline{\lambda}$), (2)의 (iii)에 의해 $\exp(\iota(t)M) = \operatorname{diag}(z, \overline{z})$입니다. (5)로 같은 계산을 하면 $\iota(\exp(tA))$의 대각성분은 $(z + \overline{z})/2 = \operatorname{Re} z$, $(1, 2)$ 성분은 $i(z - \overline{z})/2 = -\operatorname{Im} z$, $(2, 1)$ 성분은 $-i(z - \overline{z})/2 = \operatorname{Im} z$이고([[complex-conjugate]]의 (3)), $\iota$가 단사이므로 [[cosine-and-sine|코사인과 사인]]의 (5)에 의해
$$
\begin{aligned}
&\exp(tA) \\
&\quad = \exp(at)\begin{pmatrix} \cos(bt) & -\sin(bt) \\ \sin(bt) & \cos(bt) \end{pmatrix}
\end{aligned}
$$
입니다. $b \ne 0$이면 $\iota(A)$의 두 고윳값 $\lambda$, $\overline{\lambda}$는 실수가 아닌 복소수이지만 결과는 실행렬입니다.
:::

:::counterexample[지수가 단위행렬인 영이 아닌 실행렬]
앞의 예에서 $a = 0$, $b = 2\pi$, $t = 1$로 두면
$$
A = \begin{pmatrix} 0 & -2\pi \\ 2\pi & 0 \end{pmatrix}
$$
이고 $\exp(A)$는 $\cos(2\pi)$와 $\sin(2\pi)$로 된 행렬입니다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\exp(2\pi i) = 1$이고, 코사인과 사인의 (1)에 의해 $\cos(2\pi) = 1$, $\sin(2\pi) = 0$입니다. 따라서 $\exp(A) = I_2 = \exp(O)$이지만 $A \ne O$입니다. 수의 지수함수 $\exp : \mathbb{R} \to \mathbb{R}$는 단사이지만, 행렬 지수가 같다고 해서 두 행렬이 같다고 할 수는 없습니다.
:::

## 확인 질문

:::check[고윳값이 $2$와 $-3$인 $2 \times 2$ 실행렬 $A$에서 $\exp(tA)$의 각 성분은 어떤 꼴인가?]
각 성분은 어떤 실수 $\alpha$, $\alpha'$에 대하여 $\alpha\exp(2t) + \alpha'\exp(-3t)$ 꼴입니다. $\iota(A) = QMQ^{-1}$인 조르당 행렬 $M$은 $2 \times 2$이고, [[eigenvalues-of-complexified-real-matrix|실행렬을 복소수로 옮긴 행렬의 고윳값]]의 (3)에 의해 $\iota(2)$, $\iota(-3)$이 $\iota(A)$의 고윳값이므로 [[complex-jordan-normal-form|복소 조르당 표준형]]의 (3)의 (ii)에 의해 둘 다 $M$의 블록에 나옵니다. 따라서 블록은 크기 $1$인 두 개이고 $M$의 대각성분은 $\iota(2)$와 $\iota(-3)$입니다. 그 (3)의 (iii)에 의해 두 고윳값의 대수적 중복도는 모두 $1$이므로 (6)에서 $d_{u,v} = 0$이고, $\sigma_u$는 $2$나 $-3$, $\omega_u = 0$입니다. [[cosine-and-sine|코사인과 사인]]의 (2)에 의해 $\cos(0 \cdot t) = 1$, $\sin(0 \cdot t) = 0$이므로 남는 것은 $\exp(2t)$와 $\exp(-3t)$의 실수배의 합입니다.
:::

:::check[$c \ne 0$일 때 $\exp(cM)$이 대각행렬인 조르당 행렬 $M$은 어떤 것인가?]
모든 블록의 크기가 $1$인 것, 곧 $M$이 대각행렬인 것입니다. 그러면 (2)의 (iii)에 의해 $\exp(cM)$은 대각행렬입니다. 거꾸로 크기가 $2$ 이상인 블록 $J_{p_a}(\lambda_a)$가 있으면, (2)를 $i = 1$, $i' = 2$로 쓴 $(s_{a-1} + 1, s_{a-1} + 2)$ 성분이 $c\exp(c\lambda_a)$입니다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)에 의해 복소 지수함수의 값은 $0$이 아니고 [[exponential-function]]의 (1)에 의해 실수의 지수함수의 값은 양수이므로, 이 성분은 $0$이 아니고 $\exp(cM)$은 대각행렬이 아닙니다.
:::
