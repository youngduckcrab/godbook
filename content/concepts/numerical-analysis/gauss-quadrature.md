---
title: 가우스 구적
title_en: Gaussian Quadrature
aliases: [가우스 구적법, 가우스 구적의 마디와 무게, 구적 공식의 정확도, Gaussian quadrature, Gauss quadrature, nodes and weights, degree of precision]
kind: theorem
field: numerical-analysis
msc: ["65D32", "42C05", "41A55"]
level: undergrad
summary: "가중치를 곱한 적분을 n 개의 점에서의 값의 일차결합으로 어림하는 가우스 구적을 정의한다. 점을 n번째 직교다항식의 근으로 잡으면 차수가 2n − 1 이하인 모든 다항함수에서 정확하다는 것, 무게가 모두 양수라는 것, 점 n개로 차수 2n 까지 정확할 수는 없다는 것, 그런 공식이 하나뿐이라는 것을 증명한다."
requires: [weight-function, orthogonal-polynomials, roots-of-orthogonal-polynomials, polynomial-interpolation, polynomial-function, product-of-polynomial-functions, coefficients-of-polynomial-function, multiplicity-of-a-root, three-term-recurrence, linearity-and-order-of-finite-sums, series-indexed-from-zero, finite-sum-of-reals, absolute-value]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Gaussian Quadrature, diff_int.tex:1611–1800; Exercises, diff_int.tex:3369–3410, 4050–4224, 4381–4493, 4567–4610"
    checked: original
    note: "1726–1789행의 정리와 증명이 (1)이다. 다항식을 직교다항식으로 나누는 길이고, 이 항목은 보간다항식과의 차를 쓴다. 1719–1724행의 비고와 4588–4610행의 연습문제가 (3)이고, 풀이도 마디에서 0 이 되는 제곱을 쓴다. 4567–4586행의 연습문제는 (4)의 증명의 앞부분, 곧 정확한 공식의 마디로 만든 곱이 차수가 낮은 다항식과 직교한다는 것이다. 1791–1800행의 비고가 (2)(ii)의 첫 식이다. 1623–1635행의 정의는 차수가 정해진 수보다 작은 다항식에서 정확한 공식을 모두 가우스 구적이라 부르고, 이 항목은 차수 2n − 1 까지 정확한 하나만 그렇게 부른다. 1660–1681행은 가중치 1 에서 n = 1 인 경우이다. 4089–4154행의 연습문제는 k 개의 마디로 만든 곱이 직교하는 차수만큼 정확한 차수가 늘어난다는 것이고, 4050–4087행은 무게가 있다는 것을 방데르몽드 행렬로 보인다. 3369–3410행은 구간 [0, 1] 의 두 점 공식이고 예시 '구간 [0, 1]과 가중치 1의 두 점 공식'과 같은 공식이다. 4381–4493행은 가중치가 x 와 x² 일 때의 공식이고, 예시 '한 끝에서 커지는 가중치의 두 점 공식'과 같은 종류이며 가중치는 다르다."
  - ref: vaes-numerical-analysis
    loc: "Orthogonal polynomials and numerical integration: an introduction, notes/mainmatter/interpolation_approximation.typ:1060–1200; Methods with non-equidistant nodes, notes/mainmatter/numerical_integration.typ:725–879; Exercises, notes/mainmatter/numerical_integration.typ:1088–1095, 1178–1273"
    checked: original
    note: "interpolation_approximation.typ:1135–1147, 1168–1193 의 두 정리가 (5)의 무게와 (1)이다. 출처는 직교다항식의 값으로 만든 벡터가 대칭행렬의 고유벡터라는 것에서 무게를 얻고, 이 항목은 직교 전개와 (1)로 얻는다. 1096–1098행의 직교식은 합의 첨자와 근의 번호에 같은 글자 i 를 쓴다. numerical_integration.typ:777–876 의 정리는 가중치 1 에서 (1), (2)(i)의 양수, (4)를 함께 진술하고 증명한다. 출처의 마디는 n + 1 개이다. numerical_integration.typ:1088–1095 와 1178–1273 의 연습문제는 유계가 아닌 구간의 가중치에서 직교다항식의 근으로 두 점 공식을 만든다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$a < b$는 실수이고 $w$는 $(a, b)$ 위의 [[weight-function|가중치 함수]], $W = \int_a^b w$이다. $C([a, b], \mathbb{R})$, $\lVert \cdot \rVert_\infty$, $\langle \cdot, \cdot \rangle_w$와 $\lVert \cdot \rVert_w$는 그 항목의 것이고, 다항함수 $f$에 대하여 $\int_a^b fw$는 $[a, b]$로 제한한 함수의 것을 뜻한다. $(p_k)_{k \ge 0}$은 $w$의 최고차계수가 $1$인 [[orthogonal-polynomials|직교다항식]]의 열이다. $\mathcal{P}_m$은 [[polynomial-function|다항함수]]의 것이다. $n \ge 1$은 정수이다.

**마디와 무게.** $x_1 < \cdots < x_n$을 $p_n$의 근 전체라 하자. 이 수들은 모두 $(a, b)$에 든다([[roots-of-orthogonal-polynomials|직교다항식의 근]]의 (1)). 마디의 열 $(x_1, \dots, x_n)$의 [[polynomial-interpolation|라그랑주 다항함수]]를 마디의 번호에 맞추어 $\ell_1, \dots, \ell_n$으로 쓴다. 곧 $\ell_j$는 $\ell_j(x_j) = 1$이고 $i \ne j$이면 $\ell_j(x_i) = 0$인 $\mathcal{P}_{n-1}$의 하나뿐인 원소이다.
$$
\omega_j = \int_a^b \ell_j\,w \qquad (1 \le j \le n)
$$
로 두자.

**가우스 구적.** $f \in C([a, b], \mathbb{R})$이거나 $f$가 다항함수일 때
$$
G_n(f) = \sum_{j=1}^{n} \omega_jf(x_j)
$$
로 정한다. $G_n$을 $w$의 $n$점 **가우스 구적**(Gaussian quadrature)이라 하고, $x_j$를 그 **마디**(node), $\omega_j$를 그 **무게**(weight)라 한다. 가중치 함수 $w$와 무게 $\omega_j$는 다른 것이다. $G_n(\alpha f + \beta g) = \alpha G_n(f) + \beta G_n(g)$이다. 다음이 성립한다.

1. (**정확도**) $f \in \mathcal{P}_{2n-1}$이면
   $$
   \int_a^b f\,w = G_n(f)
   $$
   이다.
2. (무게의 부호와 합)
   - (i) 모든 $j$에서 $\omega_j = \int_a^b \ell_j^2\,w > 0$이다.
   - (ii) $\omega_1 + \cdots + \omega_n = W$이다.
   - (iii) $f \in C([a, b], \mathbb{R})$이고 모든 $j$에서 $|f(x_j)| \le M$이면 $|G_n(f)| \le WM$이다. 특히 $|G_n(f)| \le W\lVert f \rVert_\infty$이다.
3. (정확도의 한계) $y_1, \dots, y_n$과 $c_1, \dots, c_n$이 실수이고 $q = (t - y_1)^2\cdots(t - y_n)^2$이면 $q \in \mathcal{P}_{2n}$이고
   $$
   \sum_{j=1}^{n} c_jq(y_j) = 0 < \int_a^b q\,w
   $$
   이다. 따라서 점을 $n$개 쓰는 어떤 공식 $\sum_{j=1}^{n} c_jf(y_j)$도 $\mathcal{P}_{2n}$의 모든 원소의 적분을 정확히 주지는 못한다. $y_j$ 가운데 같은 것이 있어도 된다.
4. (유일성) $y_1 < \cdots < y_n$과 $c_1, \dots, c_n$이 실수이고 모든 $f \in \mathcal{P}_{2n-1}$에서 $\int_a^b fw = \sum_{j=1}^{n} c_jf(y_j)$이면, 모든 $j$에서 $y_j = x_j$이고 $c_j = \omega_j$이다.
5. (직교다항식으로 적은 무게) 모든 $j$에서
   $$
   \frac{1}{\omega_j} = \sum_{k=0}^{n-1} \frac{p_k(x_j)^2}{\lVert p_k \rVert_w^2}
   $$
   이다.
6. (대칭인 구간) $a = -b$이고 $(-b, b)$의 모든 $x$에서 $w(-x) = w(x)$이면, 모든 $j$에서 $x_{n+1-j} = -x_j$이고 $\omega_{n+1-j} = \omega_j$이다.
:::

:::english
$a < b$ are real numbers, $w$ is a weight function on $(a, b)$, and $W = \int_a^b w$. $C([a, b], \mathbb{R})$, $\lVert \cdot \rVert_\infty$, $\langle \cdot, \cdot \rangle_w$ and $\lVert \cdot \rVert_w$ are those of that entry, and for a polynomial function $f$, $\int_a^b fw$ means that of its restriction to $[a, b]$. $(p_k)_{k \ge 0}$ is the sequence of monic orthogonal polynomials of $w$. $\mathcal{P}_m$ is that of the entry on polynomial functions. $n \ge 1$ is an integer.

**Nodes and weights.** Let $x_1 < \cdots < x_n$ be all the roots of $p_n$. They all lie in $(a, b)$ (part (1) of the entry on the roots of orthogonal polynomials). We write $\ell_1, \dots, \ell_n$ for the Lagrange polynomials of the sequence of nodes $(x_1, \dots, x_n)$, numbered like the nodes. That is, $\ell_j$ is the only element of $\mathcal{P}_{n-1}$ with $\ell_j(x_j) = 1$ and $\ell_j(x_i) = 0$ for $i \ne j$. Put
$$
\omega_j = \int_a^b \ell_j\,w \qquad (1 \le j \le n).
$$

**Gaussian quadrature.** When $f \in C([a, b], \mathbb{R})$ or $f$ is a polynomial function, put
$$
G_n(f) = \sum_{j=1}^{n} \omega_jf(x_j).
$$
We call $G_n$ the $n$-point **Gaussian quadrature** of $w$, the $x_j$ its **nodes**, and the $\omega_j$ its **weights**. The weight function $w$ and the weights $\omega_j$ are different things. We have $G_n(\alpha f + \beta g) = \alpha G_n(f) + \beta G_n(g)$. The following hold.

1. (**Exactness**) If $f \in \mathcal{P}_{2n-1}$, then
   $$
   \int_a^b f\,w = G_n(f).
   $$
2. (Sign and sum of the weights)
   - (i) $\omega_j = \int_a^b \ell_j^2\,w > 0$ for every $j$.
   - (ii) $\omega_1 + \cdots + \omega_n = W$.
   - (iii) If $f \in C([a, b], \mathbb{R})$ and $|f(x_j)| \le M$ for every $j$, then $|G_n(f)| \le WM$. In particular $|G_n(f)| \le W\lVert f \rVert_\infty$.
3. (Limit of exactness) If $y_1, \dots, y_n$ and $c_1, \dots, c_n$ are real numbers and $q = (t - y_1)^2\cdots(t - y_n)^2$, then $q \in \mathcal{P}_{2n}$ and
   $$
   \sum_{j=1}^{n} c_jq(y_j) = 0 < \int_a^b q\,w.
   $$
   Hence no formula $\sum_{j=1}^{n} c_jf(y_j)$ using $n$ points gives the integral of every element of $\mathcal{P}_{2n}$ exactly. Some of the $y_j$ may be equal.
4. (Uniqueness) If $y_1 < \cdots < y_n$ and $c_1, \dots, c_n$ are real numbers with $\int_a^b fw = \sum_{j=1}^{n} c_jf(y_j)$ for every $f \in \mathcal{P}_{2n-1}$, then $y_j = x_j$ and $c_j = \omega_j$ for every $j$.
5. (The weights in terms of the orthogonal polynomials) For every $j$,
   $$
   \frac{1}{\omega_j} = \sum_{k=0}^{n-1} \frac{p_k(x_j)^2}{\lVert p_k \rVert_w^2}.
   $$
6. (Symmetric intervals) If $a = -b$ and $w(-x) = w(x)$ for every $x$ in $(-b, b)$, then $x_{n+1-j} = -x_j$ and $\omega_{n+1-j} = \omega_j$ for every $j$.
:::

## 직관

적분을 $n$개의 점에서의 값으로 어림한다고 합시다. 점을 아무렇게나 서로 다르게 잡아도, 그 점에서의 [[polynomial-interpolation|보간다항식]]을 대신 적분하면 차수가 $n - 1$ 이하인 다항함수에서는 정확합니다. 여기까지는 무게 $n$개만 고른 것입니다. 점의 자리 $n$개도 고를 수 있으니, 맞출 수 있는 조건은 모두 $2n$개쯤이라고 기대할 수 있습니다. $\mathcal{P}_{2n-1}$의 차원이 바로 $2n$입니다.

어디에 두면 될까요? $f$와 그 보간다항식의 차는 모든 마디에서 $0$이므로 마디 다항식의 배수입니다. $f$의 차수가 $2n - 1$ 이하이면 몫의 차수는 $n - 1$ 이하입니다. 마디 다항식이 차수가 $n - 1$ 이하인 모든 다항함수와 직교하면 이 차의 적분은 $0$입니다. 그런 마디 다항식이 바로 $p_n$입니다. 근이 서로 다르고 $(a, b)$ 안에 있다는 것이 여기서 쓰입니다.

(2)의 무게가 양수라는 것은 값에 오차가 있을 때 중요합니다. 무게의 합이 $W$로 고정되어 있으므로, 값마다의 오차가 $\delta$ 이하이면 결과의 오차는 $W\delta$ 이하입니다. 무게에 음수가 섞이면 절댓값의 합이 $W$보다 커집니다.

(4)는 이 공식을 마디와 무게를 정하는 연립방정식을 풀어 얻어도 같은 답이 나온다는 말입니다. 마디는 [[three-term-recurrence|세 항 점화식]]의 계수로 만든 대칭행렬 $\mathbf{J}_n$의 고윳값이기도 하고, 마디를 알면 무게는 (5)로 구할 수 있습니다.

## 증명

:::idea
$f$에서 보간다항식을 뺀 것을 $p_ng$로 적고 직교를 쓴다. 나머지는 알맞은 다항함수를 (1)에 넣어 얻는다. (2)에는 $\ell_j^2$, (3)에는 마디에서 모두 $0$인 제곱, (5)에는 값을 뽑아내는 함수를 넣는다.
:::

:::hint
$f \in \mathcal{P}_{2n-1}$이고 $r$이 마디에서의 보간다항식이면 $f - r$은 $p_n$으로 나누어떨어진다. 몫의 차수는 얼마 이하인가?
:::

:::hint
(4)에서는 $y_1, \dots, y_n$을 근으로 갖는 다항함수와 차수가 $n$보다 작은 다항함수의 곱을 공식에 넣어 보라.
:::

:::hint
(5)에서는 $\langle K, q \rangle_w = q(x_j)$가 모든 $q \in \mathcal{P}_{n-1}$에서 맞는 $K \in \mathcal{P}_{n-1}$을 직교다항식으로 적어 보라.
:::

:::proof
$G_n$의 선형성은 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (1)이다.

**(1).** $r = \sum_{j=1}^{n} f(x_j)\ell_j$로 두자. 이것은 마디 $x_1, \dots, x_n$에서의 $f$의 보간다항식이고 $\mathcal{P}_{n-1}$에 든다(다항식 보간과 라그랑주 꼴의 (2)). $f - r = p_ng$이고 $g$가 영함수이거나 $\deg g < n$인 다항함수 $g$가 있음을 보이자. $f = r$이면 $g = o$로 둔다. $f \ne r$이면 $f - r$은 $x_1, \dots, x_n$을 근으로 가지므로, [[multiplicity-of-a-root|근의 중복도]]의 (6)에 의해 $f - r$은 $(t - x_1)\cdots(t - x_n) = p_n$과 어떤 다항함수 $g$의 곱이다. $f - r$의 차수는 $2n - 1$ 이하이므로 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (5)에 의해 $\deg g \le n - 1$이다.

[[orthogonal-polynomials|직교다항식]]의 (2)(i)에 의해 $\int_a^b p_ng\,w = 0$이다. 따라서
$$
\begin{aligned}
\int_a^b f\,w &= \int_a^b r\,w \\
&= \sum_{j=1}^{n} f(x_j)\int_a^b \ell_j\,w \\
&= G_n(f)
\end{aligned}
$$
이다.

**(2).** (i) $\ell_j^2 \in \mathcal{P}_{2n-2} \subseteq \mathcal{P}_{2n-1}$이고 마디에서의 값은 $x_j$에서 $1$, 다른 마디에서 $0$이다. (1)에 의해 $\int_a^b \ell_j^2w = \omega_j$이다. $\ell_j^2 \ge 0$이고 $\ell_j(x_j)^2 = 1$이므로 [[weight-function|가중치 함수]]의 (2)(iii)에 의해 이 적분은 양수이다. (ii) (1)에 $f = t^0$을 넣는다. (iii) 유한 합의 선형성과 부등식의 (5), (3)과 (i), (ii)에 의해 $|G_n(f)| \le \sum_{j=1}^{n} \omega_j|f(x_j)| \le WM$이다.

**(3).** [[product-of-polynomial-functions|다항함수의 곱]]의 (5)에 의해 $q \in \mathcal{P}_{2n}$이다. $q(y_j) = 0$이므로 합은 $0$이다. $q \ge 0$이고, $(a, b)$에는 $y_1, \dots, y_n$이 아닌 점이 있어 그 점에서 $q$는 양수이다. 가중치 함수의 (2)(iii)에 의해 $\int_a^b q\,w > 0$이다.

**(4).** $q = (t - y_1)\cdots(t - y_n)$으로 두자. $q$는 차수가 $n$이고 최고차계수가 $1$이다. $g$가 $\deg g < n$인 다항함수이면 $qg \in \mathcal{P}_{2n-1}$이므로
$$
\langle q, g \rangle_w = \sum_{j=1}^{n} c_jq(y_j)g(y_j) = 0
$$
이다. 직교다항식의 (2)(ii)에 의해 $q = p_n$이다. 두 곱의 근은 같고 모두 크기순으로 놓았으므로 $y_j = x_j$이다. 이제 $\ell_j \in \mathcal{P}_{n-1} \subseteq \mathcal{P}_{2n-1}$을 공식에 넣으면 $\omega_j = \int_a^b \ell_jw = c_j$이다.

**(5).** $j$를 하나 잡고
$$
K = \sum_{k=0}^{n-1} \frac{p_k(x_j)}{\lVert p_k \rVert_w^2}\,p_k
$$
로 두자. $K \in \mathcal{P}_{n-1}$이다. $q \in \mathcal{P}_{n-1}$이면
$$
\begin{aligned}
\langle K, q \rangle_w &= \sum_{k=0}^{n-1} \frac{\langle q, p_k \rangle_w}{\lVert p_k \rVert_w^2}\,p_k(x_j) \\
&= q(x_j)
\end{aligned}
$$
이다. 둘째 등호는 직교다항식의 (3)의 전개의 $x_j$에서의 값이다. $q = \ell_j$이면 $\langle K, \ell_j \rangle_w = 1$이다. 한편 $K\ell_j \in \mathcal{P}_{2n-2}$이므로 (1)에 의해
$$
\langle K, \ell_j \rangle_w = G_n(K\ell_j) = \omega_jK(x_j)
$$
이다. 따라서 $\omega_jK(x_j) = 1$이고, $K(x_j)$가 구하는 합이다.

**(6).** 직교다항식의 (7)에 의해 $p_k(-x) = (-1)^kp_k(x)$이다. 따라서 $-x_n < \cdots < -x_1$도 $p_n$의 근 전체이고 $x_{n+1-j} = -x_j$이다. $p_k(-x_j)^2 = p_k(x_j)^2$이므로 (5)에 의해 $\omega_{n+1-j} = \omega_j$이다.
:::

## 예시와 반례

:::example[마디가 하나일 때]
$p_1 = t - a_0$이므로 $x_1 = a_0 = \tfrac{1}{W}\int_a^b x\,w(x)\,dx$이고, (2)(ii)에 의해 $\omega_1 = W$입니다. 곧 $G_1(f) = W f(a_0)$입니다. $w = 1$이면 $a_0$은 구간의 가운데 점이고 $G_1(f) = (b - a)f\bigl(\tfrac{a + b}{2}\bigr)$입니다. 점 하나만 쓰고도 일차함수까지 정확합니다.
:::

:::example[구간 [0, 1]과 가중치 1의 두 점 공식]
$p_2(x) = x^2 - x + \tfrac{1}{6}$의 근은 $\tfrac{1}{2} \pm \tfrac{\sqrt{3}}{6}$입니다. 두 점은 가운데에 대해 대칭이고 $\ell_1$, $\ell_2$의 적분은 모두 $1/2$이므로
$$
G_2(f) = \tfrac{1}{2}f(x_1) + \tfrac{1}{2}f(x_2)
$$
입니다. $x_1 + x_2 = 1$, $x_1x_2 = 1/6$에서 $x_1^3 + x_2^3 = 1/2$이므로 $G_2(t^3) = 1/4 = \int_0^1 x^3\,dx$입니다. $x_1^4 + x_2^4 = 7/18$이므로 $G_2(t^4) = 7/36$이고, $\int_0^1 x^4\,dx = 1/5$와의 차는 $1/180$입니다. 차수 $4$에서는 정확하지 않습니다.
:::

:::example[한 끝에서 커지는 가중치의 두 점 공식]
$(0, 1)$에서 $w(x) = 1/\sqrt{x}$이면 $p_2(x) = x^2 - \tfrac{6}{7}x + \tfrac{3}{35}$이고
$$
\begin{aligned}
x_{1,2} &= \tfrac{3}{7} \mp \tfrac{2\sqrt{30}}{35}, \\
\omega_{1,2} &= 1 \pm \tfrac{\sqrt{30}}{18}
\end{aligned}
$$
입니다(위의 부호가 번호 $1$의 것입니다). 무게의 합은 $W = \int_0^1 x^{-1/2}\,dx = 2$입니다. 연속함수 $f$에 대한 $\int_0^1 f(x)/\sqrt{x}\,dx$를 어림할 때 $0$에서 값이 없는 함수를 셈할 필요가 없습니다. 커지는 부분은 무게에 들어 있습니다.
:::

:::counterexample[양 끝을 마디로 잡은 두 점 공식]
$[0, 1]$과 $w = 1$에서 $0$과 $1$을 마디로 하는 공식 $\tfrac{1}{2}f(0) + \tfrac{1}{2}f(1)$은 $\mathcal{P}_1$에서 정확하지만, $t^2$에서 $\tfrac{1}{2}$을 주어 $\tfrac{1}{3}$과 다릅니다. 무게를 어떻게 바꾸어도 $\mathcal{P}_3$에서 정확해지지 않습니다. (4)에 의해 그런 두 점은 $\tfrac{1}{2} \pm \tfrac{\sqrt{3}}{6}$뿐입니다.
:::

:::counterexample[다항함수가 아닌 함수에서의 어긋남]
(1)은 차수가 $2n - 1$ 이하인 다항함수에 관한 것입니다. $[-1, 1]$과 $w = 1$에서 $f(x) = |x|$이면 $G_1(f) = 2f(0) = 0$이지만 적분은 $1$입니다.
:::

## 확인 질문

:::check[직교다항식의 제곱의 구적]
$j$, $k$가 $0$ 이상이고 $j + k \le 2n - 1$이면 $G_n(p_jp_k) = \langle p_j, p_k \rangle_w$입니다. $j = k = n$이면 어떤가요?

맞지 않습니다. $p_n$은 모든 마디에서 $0$이므로 $G_n(p_n^2) = 0$이지만 $\langle p_n, p_n \rangle_w = \lVert p_n \rVert_w^2 > 0$입니다. (3)에서 $y_j = x_j$로 둔 경우입니다.
:::

:::check[점을 덜 쓰는 공식]
$n \ge 2$일 때, 점을 $n - 1$개만 쓰는 공식이 $\mathcal{P}_{2n-1}$에서 정확할 수 있나요?

없습니다. (3)을 $n - 1$에 쓰면 $\mathcal{P}_{2n-2}$의 어떤 원소에서 이미 어긋나고, 그 함수는 $\mathcal{P}_{2n-1}$에도 듭니다.
:::

:::check[홀함수의 구적]
$[-1, 1]$과 $w = 1$에서 $f$가 연속인 홀함수, 곧 $f(-x) = -f(x)$이면 $G_n(f)$는 얼마인가요?

$0$입니다. (6)에 의해 $\omega_jf(x_j)$와 $\omega_{n+1-j}f(x_{n+1-j})$의 합이 $0$이고, $n$이 홀수일 때 가운데 마디는 $0$이라 $f(0) = 0$입니다. 이때 적분도 $0$이므로 차수와 관계없이 정확합니다.
:::
