---
title: 르장드르 다항식
title_en: Legendre Polynomials
aliases: [로드리그 공식, 르장드르 다항식의 점화식, 르장드르 다항식의 직교성, Legendre polynomials, Rodrigues formula, Bonnet recursion]
kind: theorem
field: numerical-analysis
msc: ["33C45", "42C05"]
level: undergrad
summary: 이차식의 거듭제곱을 여러 번 미분한 식으로 르장드르 다항식을 정의하고, 차수와 최고차계수, 끝점에서의 값, 구간 [−1, 1] 에서의 직교와 노름, 세 항 점화식을 증명한다. 이것을 일차함수로 옮겨 아무 닫힌구간에서 가중치가 1 일 때의 직교다항식과 그 노름을 구한다.
requires: [weight-function, orthogonal-polynomials, three-term-recurrence, higher-derivative, polynomial-function, product-of-polynomial-functions, coefficients-of-polynomial-function, roots-of-polynomial-function, finite-sums-of-functions, factorial-from-zero, power-of-a-real-number, derivative-rules, integration-by-parts, change-of-variables, mathematical-induction]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Bases of Polynomial, approx_funct_A.tex:686–714; Exercises, approx_funct_A.tex:933–938"
    checked: original
    note: "686–714행의 예가 (4)의 점화식과 P₀, …, P₃, P_k(1) = 1 을 적는다. 점화식은 미분방정식의 유계인 해가 하나뿐이라는 것에서 얻는 길을 말하고, 로드리그 공식은 보일 수 있다고만 한다. 706행의 미분방정식에는 n(n − 1) 이라고 적혀 있는데, n = 1 과 y = x 를 넣으면 맞지 않는다. n(n + 1) 이어야 한다. 933–938행의 연습문제가 (2)의 노름이다. 출처의 기호는 P_n 이다."
  - ref: dionne-partial-differential-equations
    loc: "Legendre Polynomials P_n(x) on [−1, 1], special_functions.tex:1063–1251"
    checked: original
    note: "미분방정식의 유계인 해로 정의하고, 1090–1101행이 (4)의 점화식과 로드리그 공식, 1142–1148행이 P₀, …, P₅ 이다. 노름의 증명(1187–1251행)은 이 항목의 (2)와 같이 로드리그 공식에 부분적분을 되풀이해 쓴다. (1 − x²)ⁿ 의 적분을 출처는 x = sin t 로 치환해 구하고, 이 항목은 다시 부분적분으로 구한다. 1206행과 1216–1217행의 식에는 (1 − x²) 의 지수 n 이 빠져 있다. 직교는 스투름–리우빌 이론에서 얻는다고 적는다."
  - ref: vaes-numerical-analysis
    loc: "Orthogonal polynomials, notes/mainmatter/interpolation_approximation.typ:932–940; Exercises, notes/mainmatter/numerical_integration.typ:1319–1325"
    checked: original
    note: "표가 르장드르 다항식을 [−1, 1] 에서 가중치 1 의 직교다항식이라고 적는다. 계산 연습문제가 로드리그 공식을 쓰라고 한다."
  - ref: treil-linear-algebra-done-wrong
    loc: "5장 3절 연습문제 3.10, p.134"
    checked: original
    note: "1, t, t², t³ 을 [−1, 1] 의 적분 내적으로 직교화하는 문제이다. (5)의 처음 네 함수에 상수를 곱한 것이 나온다."
  - ref: trench-real-analysis
    loc: "4.5절 연습문제 Exercise 4.5.26, trench_real_analysis.tex:19809–19838"
    checked: original
    note: "생성함수로 르장드르 다항식을 정의하고 (4)의 점화식을 보이는 문제이다."
  - ref: demanet-townsend-extrapolation
    loc: "3. How good is equally spaced least squares polynomial fitting?, (3.2) (p.11)"
    checked: original
    note: "(2)의 직교와 노름을 다른 문헌을 가리켜 인용하고 최소제곱 근사의 행렬을 어림하는 데 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다항함수, $t^k$, $\mathcal{P}_n$, 영함수 $o$는 [[polynomial-function|다항함수]], 다항함수의 곱과 거듭제곱은 [[product-of-polynomial-functions|다항함수의 곱]], 차수 $\deg$와 최고차계수는 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 것이다. $f^{(k)}$는 [[higher-derivative|고계 도함수]], $n!$은 [[factorial-from-zero|0부터의 계승]]의 것이다. 직교다항식과 가중 노름은 [[orthogonal-polynomials|직교다항식]]과 [[weight-function|가중치 함수]]의 것이다. $n$은 $0$ 이상인 정수이다.

**르장드르 다항식.** $u_n = (t^2 - t^0)^n$으로 두자. 곧 $u_n(x) = (x^2 - 1)^n$이다. 함수
$$
\operatorname{Leg}_n = \frac{1}{2^n\,n!}\,u_n^{(n)}
$$
을 $n$번째 **르장드르 다항식**(Legendre polynomial)이라 한다. 이 식을 **로드리그 공식**(Rodrigues' formula)이라 한다.
$$
\kappa_n = \frac{(2n)!}{2^n\,(n!)^2}
$$
으로 두자. 다음이 성립한다.

1. (차수, 대칭, 끝점의 값)
   - (i) $\operatorname{Leg}_n$은 차수가 $n$이고 최고차계수가 $\kappa_n$인 다항함수이다.
   - (ii) 모든 실수 $x$에서 $\operatorname{Leg}_n(-x) = (-1)^n\operatorname{Leg}_n(x)$이다.
   - (iii) $\operatorname{Leg}_n(1) = 1$이고 $\operatorname{Leg}_n(-1) = (-1)^n$이다.
2. (직교와 노름) $m \ne n$이 $0$ 이상인 정수이면
   $$
   \int_{-1}^1 \operatorname{Leg}_m(x)\operatorname{Leg}_n(x)\,dx = 0
   $$
   이고,
   $$
   \int_{-1}^1 \operatorname{Leg}_n(x)^2\,dx = \frac{2}{2n + 1}
   $$
   이다. 또 $q$가 영함수이거나 $\deg q < n$인 다항함수이면 $\int_{-1}^1 \operatorname{Leg}_n(x)q(x)\,dx = 0$이다.
3. (직교다항식) $(-1, 1)$에서 값이 $1$인 상수함수를 가중치로 할 때의 최고차계수가 $1$인 $n$번째 직교다항식 $p_n$은 $\kappa_n^{-1}\operatorname{Leg}_n$이고
   $$
   \begin{aligned}
   &\int_{-1}^1 p_n(x)^2\,dx \\
   &\quad = \frac{2^{2n+1}(n!)^4}{(2n + 1)\,((2n)!)^2}
   \end{aligned}
   $$
   이다. [[three-term-recurrence|직교다항식의 세 항 점화식]]의 계수는 모든 $n \ge 0$에서 $a_n = 0$이고, $n \ge 1$이면
   $$
   b_n = \frac{n^2}{4n^2 - 1}
   $$
   이다.
4. (점화식) $n \ge 1$이면
   $$
   \begin{aligned}
   &(n + 1)\operatorname{Leg}_{n+1} \\
   &\quad = (2n + 1)\,t\operatorname{Leg}_n - n\operatorname{Leg}_{n-1}
   \end{aligned}
   $$
   이다.
5. (처음 다섯) $\operatorname{Leg}_0(x) = 1$, $\operatorname{Leg}_1(x) = x$이고
   $$
   \begin{aligned}
   \operatorname{Leg}_2(x) &= \tfrac{1}{2}(3x^2 - 1), \\
   \operatorname{Leg}_3(x) &= \tfrac{1}{2}(5x^3 - 3x), \\
   \operatorname{Leg}_4(x) &= \tfrac{1}{8}(35x^4 - 30x^2 + 3)
   \end{aligned}
   $$
   이다.
6. (구간 옮기기) $a < b$가 실수이고 $c = \dfrac{a + b}{2}$, $h = \dfrac{b - a}{2}$라 하자. $(a, b)$에서 값이 $1$인 상수함수를 가중치로 할 때의 최고차계수가 $1$인 $n$번째 직교다항식을 $q_n$이라 하면, 모든 실수 $x$에서
   $$
   \begin{aligned}
   q_n(x) &= h^n\,p_n\Bigl(\frac{x - c}{h}\Bigr) \\
   &= \frac{h^n}{\kappa_n}\operatorname{Leg}_n\Bigl(\frac{x - c}{h}\Bigr)
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &\int_a^b q_n(x)^2\,dx \\
   &\quad = \frac{(b - a)^{2n+1}(n!)^4}{(2n + 1)\,((2n)!)^2}
   \end{aligned}
   $$
   이다. 따라서 $q_n$의 근은 정확히 $\operatorname{Leg}_n$의 근 $z$에 대한 $c + hz$이다.
:::

:::english
Polynomial functions, $t^k$, $\mathcal{P}_n$ and the zero function $o$ are those of the entry on polynomial functions, products and powers of polynomial functions those of the entry on products, and the degree $\deg$ and the leading coefficient those of the entry on coefficients and degree. $f^{(k)}$ is that of the entry on higher derivatives, and $n!$ that of the entry on factorials from zero. Orthogonal polynomials and weighted norms are those of the entries on orthogonal polynomials and weight functions. $n$ is an integer with $n \ge 0$.

**Legendre polynomials.** Put $u_n = (t^2 - t^0)^n$, that is, $u_n(x) = (x^2 - 1)^n$. The function
$$
\operatorname{Leg}_n = \frac{1}{2^n\,n!}\,u_n^{(n)}
$$
is called the $n$th **Legendre polynomial**. This formula is called **Rodrigues' formula**. Put
$$
\kappa_n = \frac{(2n)!}{2^n\,(n!)^2}.
$$
The following hold.

1. (Degree, symmetry, values at the endpoints)
   - (i) $\operatorname{Leg}_n$ is a polynomial function of degree $n$ with leading coefficient $\kappa_n$.
   - (ii) $\operatorname{Leg}_n(-x) = (-1)^n\operatorname{Leg}_n(x)$ for every real $x$.
   - (iii) $\operatorname{Leg}_n(1) = 1$ and $\operatorname{Leg}_n(-1) = (-1)^n$.
2. (Orthogonality and norm) If $m \ne n$ are integers with $m, n \ge 0$, then
   $$
   \int_{-1}^1 \operatorname{Leg}_m(x)\operatorname{Leg}_n(x)\,dx = 0,
   $$
   and
   $$
   \int_{-1}^1 \operatorname{Leg}_n(x)^2\,dx = \frac{2}{2n + 1}.
   $$
   Moreover, if $q$ is the zero function or a polynomial function with $\deg q < n$, then $\int_{-1}^1 \operatorname{Leg}_n(x)q(x)\,dx = 0$.
3. (Orthogonal polynomials) The $n$th monic orthogonal polynomial $p_n$ on $(-1, 1)$ for the weight that is constantly $1$ is $\kappa_n^{-1}\operatorname{Leg}_n$, and
   $$
   \begin{aligned}
   &\int_{-1}^1 p_n(x)^2\,dx \\
   &\quad = \frac{2^{2n+1}(n!)^4}{(2n + 1)\,((2n)!)^2}.
   \end{aligned}
   $$
   The coefficients of the entry on the three-term recurrence are $a_n = 0$ for every $n \ge 0$, and
   $$
   b_n = \frac{n^2}{4n^2 - 1}
   $$
   for $n \ge 1$.
4. (Recurrence) For $n \ge 1$,
   $$
   \begin{aligned}
   &(n + 1)\operatorname{Leg}_{n+1} \\
   &\quad = (2n + 1)\,t\operatorname{Leg}_n - n\operatorname{Leg}_{n-1}.
   \end{aligned}
   $$
5. (The first five) $\operatorname{Leg}_0(x) = 1$, $\operatorname{Leg}_1(x) = x$, and
   $$
   \begin{aligned}
   \operatorname{Leg}_2(x) &= \tfrac{1}{2}(3x^2 - 1), \\
   \operatorname{Leg}_3(x) &= \tfrac{1}{2}(5x^3 - 3x), \\
   \operatorname{Leg}_4(x) &= \tfrac{1}{8}(35x^4 - 30x^2 + 3).
   \end{aligned}
   $$
6. (Moving the interval) Let $a < b$ be real numbers, $c = \dfrac{a + b}{2}$ and $h = \dfrac{b - a}{2}$. If $q_n$ is the $n$th monic orthogonal polynomial on $(a, b)$ for the weight that is constantly $1$, then for every real $x$
   $$
   \begin{aligned}
   q_n(x) &= h^n\,p_n\Bigl(\frac{x - c}{h}\Bigr) \\
   &= \frac{h^n}{\kappa_n}\operatorname{Leg}_n\Bigl(\frac{x - c}{h}\Bigr)
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   &\int_a^b q_n(x)^2\,dx \\
   &\quad = \frac{(b - a)^{2n+1}(n!)^4}{(2n + 1)\,((2n)!)^2}.
   \end{aligned}
   $$
   Hence the roots of $q_n$ are exactly the numbers $c + hz$ for the roots $z$ of $\operatorname{Leg}_n$.
:::

## 직관

$[-1, 1]$에서 가중치를 $1$로 두면 직교다항식을 식 하나로 적을 수 있습니다. $n$번째 직교다항식은 차수가 $n$보다 작은 모든 다항함수와 직교해야 합니다. $\int gq = 0$을 부분적분으로 얻으려면, $g$를 어떤 함수 $u$의 $n$계 도함수로 두고 미분을 $q$ 쪽으로 $n$번 넘기면 됩니다. 차수가 $n$보다 작은 $q$는 $n$번 미분하면 사라집니다.

넘길 때마다 양 끝의 값이 나옵니다. 그것이 모두 $0$이 되려면 $u$와 그 도함수가 $\pm 1$에서 $n - 1$계까지 $0$이어야 합니다. $1$과 $-1$을 모두 중복도가 $n$ 이상인 근으로 갖는 다항함수 가운데 차수가 가장 낮은 것은 $(x^2 - 1)^n$의 상수배이고, 차수가 $2n$이라 $n$번 미분하면 차수가 꼭 $n$입니다.

앞에 붙은 상수 $1/(2^nn!)$은 $1$에서의 값을 $1$로 맞추려고 둔 것입니다. 그래서 최고차계수가 $1$인 직교다항식 $p_n$과는 상수배만큼 다릅니다. 적분의 오차를 말할 때는 $p_n$과 그 노름이 쓰이므로 (3)과 (6)에 따로 적었습니다.

## 증명

:::idea
$(t - c)^ng$를 $c$에서 미분한 값을 먼저 구해 끝점의 값을 얻는다. 적분은 모두 부분적분을 $n$번 되풀이해 구하고, 나머지는 직교다항식의 유일성과 세 항 점화식에서 나온다.
:::

:::hint
$\int_{-1}^1 u_n^{(n)}q$에서 부분적분을 한 번 하면 $u_n^{(n-1)}$과 $q'$이 남는다. 양 끝의 값은 왜 $0$인가?
:::

:::hint
노름을 구할 때는 $q = \operatorname{Leg}_n$을 넣는다. $\operatorname{Leg}_n^{(n)}$은 상수함수이다.
:::

:::proof
다항함수는 무한 번 미분가능하고 도함수도 다항함수이며([[higher-derivative|고계 도함수]]의 (8)을 $a = 0$으로 읽은 것), 닫힌구간으로 제한하면 연속미분가능하다([[finite-sums-of-functions|함수의 유한 합]]의 (7)).

**(가)** $c$가 실수이고 $g$가 다항함수이며 $n \ge 0$, $f = (t - c)^ng$이면, $0 \le j < n$인 정수 $j$에서 $f^{(j)}(c) = 0$이고 $f^{(n)}(c) = n!\,g(c)$이다. $n$에 대한 귀납으로 보인다. $n = 0$이면 $f = g$이다. $n \ge 1$이고 $n - 1$에서 맞다고 하자. $f(c) = 0$이고, [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4)에 의해
$$
f' = (t - c)^{n-1}\bigl(ng + (t - c)g'\bigr)
$$
이다. $f^{(j)} = (f')^{(j-1)}$이므로(고계 도함수의 (4)) 귀납 가정에 의해 $1 \le j < n$이면 $f^{(j)}(c) = 0$이고, $f^{(n)}(c) = (n - 1)!\cdot n\,g(c) = n!\,g(c)$이다.

**(1).** (i) [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (8)에 의해 $u_n$은 차수가 $2n$이고 최고차계수가 $1$이다. $u_n(x) = \sum_{j=0}^{2n} c_jx^j$라 하면 $c_{2n} = 1$이고, 고계 도함수의 (8)(i)에 의해
$$
u_n^{(n)}(x) = \sum_{j=0}^{n} \frac{(j + n)!}{j!}\,c_{j+n}\,x^j
$$
이다. $x^n$의 계수는 $(2n)!/n!$이고, 이것을 $2^nn!$로 나누면 $\kappa_n$이다. $\kappa_n \ne 0$이다.

(ii) $u_n(-x) = u_n(x)$이므로 계수의 유일성(같은 항목의 (2))에 의해 $c_j = (-1)^jc_j$이고, 홀수 $j$에서 $c_j = 0$이다. 위의 식에서 $x^j$의 계수가 $0$이 아니면 $j + n$은 짝수이고 $(-1)^j = (-1)^n$이다. 따라서 $u_n^{(n)}(-x) = (-1)^nu_n^{(n)}(x)$이다.

(iii) $u_n = (t - 1)^n(t + 1)^n$이므로 (가)를 $c = 1$, $g = (t + 1)^n$으로 쓰면 $u_n^{(n)}(1) = n!\,2^n$이고 $\operatorname{Leg}_n(1) = 1$이다. $-1$에서의 값은 (ii)이다.

**(나)** $q$가 다항함수이면
$$
\int_{-1}^1 u_n^{(n)}q = (-1)^n\int_{-1}^1 u_nq^{(n)}
$$
이다. $0 \le k < n$이라 하자. $u_n = (t - 1)^n(t + 1)^n$이고 $0 \le n - k - 1 < n$이므로, (가)를 $c = 1$과 $c = -1$에 쓰면 $u_n^{(n-k-1)}$은 $1$과 $-1$에서 $0$이다. [[integration-by-parts|부분적분]]의 (1)에 의해
$$
\begin{aligned}
&\int_{-1}^1 u_n^{(n-k)}q^{(k)} \\
&\quad = -\int_{-1}^1 u_n^{(n-k-1)}q^{(k+1)}
\end{aligned}
$$
이다. 이것을 $k = 0, 1, \dots, n - 1$에 차례로 쓰면 된다. $n = 0$이면 쓸 것이 없다.

**(2).** $q$가 영함수이거나 $\deg q < n$이면 고계 도함수의 (8)(ii)에 의해 $q^{(n)} = o$이므로 (나)에 의해 $\int_{-1}^1 \operatorname{Leg}_nq = 0$이다. $m \ne n$이면 둘 가운데 큰 번호 쪽에 이것을 쓰면 첫째 식이다.

노름을 구하자. $I_n = \int_{-1}^1 (1 - x^2)^n\,dx$로 두면
$$
I_n = \frac{2^{2n+1}(n!)^2}{(2n + 1)!}
$$
이다. $n = 0$이면 양쪽이 $2$이다. $n \ge 1$이면 $(1 - x^2)^n$과 $x$에 부분적분을 쓴다. 양 끝의 값이 $0$이므로
$$
\begin{aligned}
I_n &= 2n\int_{-1}^1 x^2(1 - x^2)^{n-1}\,dx \\
&= 2n(I_{n-1} - I_n)
\end{aligned}
$$
이고 $I_n = \dfrac{2n}{2n + 1}I_{n-1}$이다. 오른쪽 식의 $n$번째 값을 $n - 1$번째 값으로 나누면 $\dfrac{4n^2}{(2n + 1)(2n)} = \dfrac{2n}{2n + 1}$이므로 귀납에 의해 맞다.

(1)(i)에 의해 $\operatorname{Leg}_n^{(n)}$은 값이 $n!\,\kappa_n = \dfrac{(2n)!}{2^nn!}$인 상수함수이다. (나)를 $q = \operatorname{Leg}_n$으로 쓰고 $(-1)^nu_n(x) = (1 - x^2)^n$을 넣으면
$$
\begin{aligned}
\int_{-1}^1 \operatorname{Leg}_n^2 &= \frac{1}{2^nn!}\cdot\frac{(2n)!}{2^nn!}\,I_n \\
&= \frac{(2n)!}{4^n(n!)^2}\cdot\frac{2\cdot 4^n(n!)^2}{(2n + 1)!} \\
&= \frac{2}{2n + 1}
\end{aligned}
$$
이다.

**(3).** 가중치가 $1$이면 가중 내적은 보통의 적분이다([[weight-function|가중치 함수]]의 (5)). (1)(i)과 (2)에 의해 $\operatorname{Leg}_n$은 차수가 $n$이고 최고차계수가 $\kappa_n$이며 차수가 더 낮은 모든 다항함수와 직교하므로, [[orthogonal-polynomials|직교다항식]]의 (2)(ii)에 의해 $\operatorname{Leg}_n = \kappa_np_n$이다. 노름의 제곱은
$$
\begin{aligned}
&\frac{1}{\kappa_n^2}\cdot\frac{2}{2n + 1} \\
&\quad = \frac{4^n(n!)^4}{((2n)!)^2}\cdot\frac{2}{2n + 1}
\end{aligned}
$$
이다. 가중치가 $0$에 대해 대칭이므로 세 항 점화식의 (2)(iii)에 의해 $a_n = 0$이다. $n \ge 1$이면
$$
\begin{aligned}
\frac{\kappa_n}{\kappa_{n-1}} &= \frac{(2n)(2n - 1)}{2n^2} \\
&= \frac{2n - 1}{n}
\end{aligned}
$$
이므로, $b_n$은 이웃한 노름의 제곱의 비로서
$$
\begin{aligned}
b_n &= \frac{\kappa_{n-1}^2}{\kappa_n^2}\cdot\frac{2n - 1}{2n + 1} \\
&= \frac{n^2}{(2n - 1)(2n + 1)}
\end{aligned}
$$
이다.

**(4), (5).** 세 항 점화식의 (1)에 의해 $p_{n+1} = t\,p_n - b_np_{n-1}$이다. $\kappa_{n+1}$을 곱하면 $\operatorname{Leg}_{n+1} = \dfrac{\kappa_{n+1}}{\kappa_n}t\operatorname{Leg}_n - \dfrac{\kappa_{n+1}}{\kappa_{n-1}}b_n\operatorname{Leg}_{n-1}$이다. (3)에서 $\dfrac{\kappa_{n+1}}{\kappa_n} = \dfrac{2n + 1}{n + 1}$이고
$$
\begin{aligned}
&\frac{\kappa_{n+1}}{\kappa_{n-1}}\,b_n \\
&\quad = \frac{(2n + 1)(2n - 1)}{(n + 1)n} \\
&\qquad \cdot\frac{n^2}{(2n - 1)(2n + 1)} \\
&\quad = \frac{n}{n + 1}
\end{aligned}
$$
이므로 양쪽에 $n + 1$을 곱하면 (4)이다. $\operatorname{Leg}_0 = u_0 = t^0$이고 $\operatorname{Leg}_1 = \tfrac{1}{2}u_1' = t$이다. (4)를 $n = 1, 2, 3$에 차례로 쓰면 나머지 셋이 나온다.

**(6).** $r_n(x) = h^np_n\bigl((x - c)/h\bigr)$으로 두자. $p_n$의 $t^j$의 계수를 $d_j$라 하면 $r_n = \sum_{j=0}^{n} d_jh^{n-j}(t - c)^j$이고 $d_n = 1$이므로, $r_n$은 차수가 $n$이고 최고차계수가 $1$인 다항함수이다. [[change-of-variables|치환적분]]의 (3)을 $x = hs + c$로 쓰면
$$
\begin{aligned}
&\int_a^b r_j(x)r_k(x)\,dx \\
&\quad = h^{j+k+1}\int_{-1}^1 p_j(s)p_k(s)\,ds
\end{aligned}
$$
이다. $j \ne k$이면 $0$이므로 직교다항식의 (1)의 유일성에 의해 $r_n = q_n$이다. $j = k = n$이면 (3)의 값에 $h^{2n+1} = (b - a)^{2n+1}/2^{2n+1}$을 곱한 것이다. 마지막 문장은 $q_n(x) = 0$인 것이 정확히 $\operatorname{Leg}_n\bigl((x - c)/h\bigr) = 0$일 때라는 것이다.
:::

## 예시와 반례

:::example[정의대로 구한 둘째 르장드르 다항식]
$u_2(x) = x^4 - 2x^2 + 1$이고 $u_2''(x) = 12x^2 - 4$입니다. $2^2\cdot 2! = 8$로 나누면 $\operatorname{Leg}_2(x) = \tfrac{1}{2}(3x^2 - 1)$이고, $1$에서의 값은 $1$입니다. 최고차계수는 $\kappa_2 = 4!/(4\cdot 4) = 3/2$이므로 $p_2(x) = x^2 - \tfrac{1}{3}$입니다.
:::

:::example[네제곱함수에 가장 가까운 이차함수]
$p_4(x) = x^4 - \tfrac{6}{7}x^2 + \tfrac{3}{35}$입니다. [[orthogonal-polynomials|직교다항식]]의 (4)에 의해 $\mathcal{P}_3$의 원소 $q$ 가운데 $\int_{-1}^1 (x^4 - q(x))^2\,dx$를 가장 작게 하는 것은 $x$에서의 값이 $\tfrac{6}{7}x^2 - \tfrac{3}{35}$인 함수 하나이고, 가장 작은 값은 (3)에 의해 $128/11025$, 약 $0.0116$입니다. 삼차 이하에서 찾아도 답은 이차함수입니다.
:::

:::counterexample[구간을 반으로 줄인 적분]
직교는 $[-1, 1]$에서의 말입니다. $[0, 1]$에서는
$$
\begin{aligned}
&\int_0^1 \operatorname{Leg}_1(x)\operatorname{Leg}_2(x)\,dx \\
&\quad = \int_0^1 \frac{3x^3 - x}{2}\,dx = \frac{1}{8}
\end{aligned}
$$
이라 $0$이 아닙니다. $[0, 1]$의 직교다항식은 (6)으로 옮긴 것이고, $q_2(x) = x^2 - x + \tfrac{1}{6}$입니다.
:::

:::counterexample[최고차계수를 1로 맞춘 함수의 끝점 값]
$\operatorname{Leg}_n(1) = 1$이지만 $p_n(1)$은 $1/\kappa_n$입니다. $p_2(1) = 2/3$, $p_3(1) = 2/5$입니다. 상수 하나를 곱해 최고차계수와 끝점의 값을 함께 $1$로 맞출 수 있는 것은 $\kappa_n = 1$인 $n = 0$과 $n = 1$뿐입니다.
:::

## 확인 질문

:::check[세제곱함수의 전개]
$t^3$을 르장드르 다항식의 일차결합으로 적으면 무엇인가요?

$t^3 = \tfrac{2}{5}\operatorname{Leg}_3 + \tfrac{3}{5}\operatorname{Leg}_1$입니다. $x^3$의 계수를 맞추면 $\operatorname{Leg}_3$의 계수가 $2/5$이고, $\tfrac{2}{5}\operatorname{Leg}_3(x) = x^3 - \tfrac{3}{5}x$이므로 $\tfrac{3}{5}x$를 더하면 됩니다. 두 계수의 합은 $1$에서의 값 $1$입니다.
:::

:::check[원점에서의 값]
$\operatorname{Leg}_n(0)$은 언제 $0$인가요? 처음 몇 값을 점화식으로 구해 보세요.

$n$이 홀수이면 (1)(ii)에 의해 $0$입니다. (4)에 $x = 0$을 넣으면 $\operatorname{Leg}_{n+1}(0) = -\tfrac{n}{n + 1}\operatorname{Leg}_{n-1}(0)$이므로, 짝수 번호의 값은 $1$, $-\tfrac{1}{2}$, $\tfrac{3}{8}$, $-\tfrac{5}{16}$으로 이어지고 $0$이 되지 않습니다. 따라서 $0$이 되는 것은 정확히 $n$이 홀수일 때입니다.
:::
