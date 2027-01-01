---
title: 파프 변환과 오일러 변환
title_en: The Pfaff and Euler Transformations
aliases: [초기하함수의 변환 공식, 오일러 변환 공식, 파프 변환 공식, "Pfaff transformation", "Euler transformation", "linear transformation of the hypergeometric function"]
kind: theorem
field: special-functions
msc: ["33C05"]
level: undergrad
summary: "초기하급수의 합을 1 − z 의 거듭제곱과 매개변수나 변수가 바뀐 초기하급수의 곱으로 쓰는 두 공식을 증명한다. 양변이 같은 초기하 방정식을 만족하고 0 에서 값이 같다는 것만 확인한다. 변수를 z/(z − 1) 로 바꾸는 파프 변환은 급수의 합을 실수부가 1/2 보다 작은 반평면까지 넓힌다."
requires: [complex-number, complex-field, complex-plane-as-metric-space, complex-exponential-function, derivative-of-complex-exponential, addition-law-of-complex-exponential, principal-logarithm, complex-derivative, complex-derivative-rules, star-shaped-open-set, identity-theorem, extended-gamma-function, hypergeometric-series, hypergeometric-equation-at-zero]
proof: full
sources:
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 3.2절 Euler's integral representation, 따름정리 9.10 과 그 증명, 식 (9.44), (9.45), p.129–130; Remark 9.7, p.130"
    checked: original
    note: "(1)이 (9.45), (2)가 (9.44)와 Remark 9.7 이다. 출처는 오일러 적분에서 t 를 1 − s 로 치환해 파프 변환을 얻고, 그것을 두 번 써서 오일러 변환을 얻는다. 이때 c 의 실수부가 b 의 실수부보다 크고 그것이 양수라고 가정한 뒤, 나머지 매개변수는 연습문제 6 의 해석적 연장으로 넘긴다. 이 항목은 적분을 쓰지 않고 양변이 만족하는 미분방정식을 비교한다. 확인 질문 '파프 변환을 두 번 쓰기'는 출처가 오일러 변환을 얻는 계산이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 공식과 예시의 값을 25자리로 계산해 맞추고 경계에서 거짓이던 설명 문장 아홉을 고쳤다. 지휘자가 진술·증명의 계수 계산과 예시를 다시 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수와 $\operatorname{Re}$는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 열린 공 $B(0, 1)$은 [[complex-plane-as-metric-space|복소평면의 거리]], 복소 지수함수 $\exp$는 [[complex-exponential-function]], $\Omega$와 $\operatorname{Log}$는 [[principal-logarithm|주 로그]], 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. $0$ 이하의 정수를 뺀 복소평면 $P$는 [[extended-gamma-function|감마함수의 연장과 극]], ${}_2F_1$은 [[hypergeometric-series|초기하급수]]의 것이다.

$a$, $b$는 복소수이고 $c \in P$라 하자. $\operatorname{Re} z < 1$이면 $1 - z \in \Omega$이다. 다음이 성립한다.

1. (**오일러 변환**) $|z| < 1$이면
   $$
   \begin{aligned}
   &{}_2F_1(a, b; c; z) \\
   &\ = \exp\bigl((c - a - b)\operatorname{Log}(1 - z)\bigr) \\
   &\quad \cdot {}_2F_1(c - a, c - b; c; z)
   \end{aligned}
   $$
   이다.
2. (**파프 변환**) $W = \{z \in \mathbb{C} : \operatorname{Re} z < \frac{1}{2}\}$로 두자.
   - (i) $z \ne 1$일 때 $\bigl|\frac{z}{z - 1}\bigr| < 1$인 것은 정확히 $z \in W$일 때이다.
   - (ii) $|z| < 1$이고 $z \in W$이면
     $$
     \begin{aligned}
     &{}_2F_1(a, b; c; z) \\
     &\ = \exp\bigl(-a\operatorname{Log}(1 - z)\bigr) \\
     &\quad \cdot {}_2F_1\Bigl(a, c - b; c; \frac{z}{z - 1}\Bigr)
     \end{aligned}
     $$
     이다.
   - (iii) (ii)의 오른쪽은 $W$의 모든 $z$에서 정해지고 $W$에서 정칙이다. $W$에서 정칙이고 $B(0, 1) \cap W$에서 ${}_2F_1(a, b; c; z)$와 같은 함수는 이것 하나뿐이다.
3. (다항식인 경우) $m$이 $0$ 이상인 정수이면 $z \ne 1$인 모든 복소수 $z$에서
   $$
   \begin{aligned}
   &{}_2F_1(-m, b; c; z) \\
   &\ = (1 - z)^m \\
   &\quad \cdot {}_2F_1\Bigl(-m, c - b; c; \frac{z}{z - 1}\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ those of the entry on the field of complex numbers, the open ball $B(0, 1)$ that of the entry on the metric of the complex plane, the complex exponential function $\exp$ that of the entry on the complex exponential function, $\Omega$ and $\operatorname{Log}$ those of the entry on the principal logarithm, and holomorphic functions those of the entry on complex differentiation. The complex plane $P$ without the integers at most $0$ is that of the entry on the extension of the gamma function and its poles, and ${}_2F_1$ that of the entry on the hypergeometric series.

Let $a$, $b$ be complex numbers and $c \in P$. If $\operatorname{Re} z < 1$, then $1 - z \in \Omega$. The following hold.

1. (Euler's transformation) If $|z| < 1$, then
   $$
   \begin{aligned}
   &{}_2F_1(a, b; c; z) \\
   &\ = \exp\bigl((c - a - b)\operatorname{Log}(1 - z)\bigr) \\
   &\quad \cdot {}_2F_1(c - a, c - b; c; z) .
   \end{aligned}
   $$
2. (Pfaff's transformation) Put $W = \{z \in \mathbb{C} : \operatorname{Re} z < \frac{1}{2}\}$.
   - (i) For $z \ne 1$, we have $\bigl|\frac{z}{z - 1}\bigr| < 1$ exactly when $z \in W$.
   - (ii) If $|z| < 1$ and $z \in W$, then
     $$
     \begin{aligned}
     &{}_2F_1(a, b; c; z) \\
     &\ = \exp\bigl(-a\operatorname{Log}(1 - z)\bigr) \\
     &\quad \cdot {}_2F_1\Bigl(a, c - b; c; \frac{z}{z - 1}\Bigr) .
     \end{aligned}
     $$
   - (iii) The right-hand side of (ii) is defined for every $z$ in $W$ and is holomorphic on $W$. It is the only function holomorphic on $W$ that equals ${}_2F_1(a, b; c; z)$ on $B(0, 1) \cap W$.
3. (The polynomial case) If $m$ is an integer at least $0$, then for every complex number $z \ne 1$
   $$
   \begin{aligned}
   &{}_2F_1(-m, b; c; z) \\
   &\ = (1 - z)^m \\
   &\quad \cdot {}_2F_1\Bigl(-m, c - b; c; \frac{z}{z - 1}\Bigr) .
   \end{aligned}
   $$
:::

## 직관

초기하 방정식은 $z = 0$과 $z = 1$에서 $f''$의 계수가 $0$이 됩니다. 이 방정식의 해에 $1 - z$의 거듭제곱을 곱하거나, $0$은 그대로 두고 변수를 $\frac{z}{z - 1}$로 바꾸면 방정식의 모양이 달라집니다. 거듭제곱의 지수를 잘 고르면 매개변수만 바뀐 초기하 방정식으로 돌아옵니다. 오일러 변환은 앞의 것이고 파프 변환은 둘을 함께 한 것입니다.

[[hypergeometric-equation-at-zero|초기하 방정식의 0 에서의 해]]에 의하면 $0$에서 정칙인 해는 $0$에서의 값으로 정해지므로, 두 식이 같은 방정식을 만족한다는 것을 계산으로 확인하면 증명이 끝납니다. 계수를 비교하는 증명을 하려 들면 급수 둘의 곱을 펼쳐야 해서 훨씬 번거롭습니다.

두 공식은 쓸모가 다릅니다. 오일러 변환은 $\delta = c - a - b$의 부호를 뒤집습니다. 오른쪽의 급수에서는 $c - (c - a) - (c - b) = -\delta$이므로, $\operatorname{Re}\delta < 0$이어서 $z = 1$에서 절대수렴하지 않는 급수를, $1$에서도 절대수렴하는 급수와 $(1 - z)^{\delta}$의 곱으로 바꿉니다. 파프 변환은 수렴하는 자리를 옮깁니다. $z = -1$은 수렴원 위의 점이지만 $\frac{z}{z - 1} = \frac{1}{2}$은 원판 깊숙이 있습니다. 책에서는 $\exp\bigl(-a\operatorname{Log}(1 - z)\bigr)$을 $(1 - z)^{-a}$으로 적습니다.

## 증명

:::idea
오른쪽이 $0$의 둘레에서 정칙이고 매개변수가 $a$, $b$, $c$인 초기하 방정식을 만족하며 $0$에서 값이 $1$임을 보인다. 그러면 초기하 방정식의 $0$에서의 해가 하나뿐이라는 정리가 등식을 준다.
:::

:::hint
$\delta = c - a - b$, $p(z) = \exp(\delta\operatorname{Log}(1 - z))$이면 $p' = -\frac{\delta p}{1 - z}$이다. $u = pg$를 방정식에 넣고 $p$로 나누어 본다.
:::

:::hint
$w = \frac{z}{z - 1}$이면 $1 - w = \frac{1}{1 - z}$이고 $w' = -\frac{1}{(1 - z)^2}$이다.
:::

:::proof
$\operatorname{Re} z < 1$이면 $\operatorname{Re}(1 - z) > 0$이므로 [[principal-logarithm|주 로그]]의 (1)의 (i)에 의해 $1 - z \in \Omega$이다. 복소수 $s$에 대하여 $p_s(z) = \exp\bigl(s\operatorname{Log}(1 - z)\bigr)$로 두면, 주 로그의 (2)와 [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1), [[complex-derivative-rules|복소 미분의 법칙]]의 (5)에 의해 $p_s$는 $\operatorname{Re} z < 1$에서 정칙이고
$$
\begin{aligned}
p_s'(z) &= -\frac{s}{1 - z}\,p_s(z), \\
p_s''(z) &= \frac{s(s - 1)}{(1 - z)^2}\,p_s(z)
\end{aligned}
$$
이다. 정칙함수 $f$에 대하여
$$
\begin{aligned}
L[f] &= z(1 - z)f'' \\
&\quad + \bigl(c - (a + b + 1)z\bigr)f' - abf
\end{aligned}
$$
로 쓴다.

**1단계: 1의 증명.** $\delta = c - a - b$, $a_1 = c - a$, $b_1 = c - b$로 두고 $g(z) = {}_2F_1(a_1, b_1; c; z)$, $u = p_\delta\,g$라 하자. $u$는 $B(0, 1)$에서 정칙이고 $u(0) = 1$이다. 곱의 법칙으로
$$
\begin{aligned}
\frac{u'}{p_\delta} &= g' - \frac{\delta}{1 - z}\,g, \\
\frac{u''}{p_\delta} &= g'' - \frac{2\delta}{1 - z}\,g' \\
&\quad + \frac{\delta(\delta - 1)}{(1 - z)^2}\,g
\end{aligned}
$$
이므로 $L[u]/p_\delta$에서 $g''$의 계수는 $z(1 - z)$이고, $g'$의 계수는
$$
\begin{aligned}
&c - (a + b + 1 + 2\delta)z \\
&\quad = c - (a_1 + b_1 + 1)z
\end{aligned}
$$
이다. $a_1 + b_1 = 2c - a - b = a + b + 2\delta$이기 때문이다. $g$의 계수는
$$
\begin{aligned}
&\frac{\delta}{1 - z}\bigl((\delta - 1)z - c \\
&\qquad\quad + (a + b + 1)z\bigr) - ab \\
&\quad = \frac{\delta}{1 - z}(cz - c) - ab \\
&\quad = -(c\,\delta + ab) = -a_1 b_1
\end{aligned}
$$
이다. 첫 등호에서 $\delta + a + b = c$를 쓰고, 마지막에서 $a_1 b_1 = c^2 - (a + b)c + ab$를 썼다. 따라서 $L[u]/p_\delta$는 매개변수가 $a_1$, $b_1$, $c$인 초기하 방정식의 왼쪽에 $g$를 넣은 것이고, [[hypergeometric-equation-at-zero|초기하 방정식의 0 에서의 해]]의 (1)에 의해 $0$이다. 곧 $u$는 $B(0, 1)$에서 매개변수가 $a$, $b$, $c$인 초기하 방정식을 만족한다. 같은 정리에 의해 $u(z) = u(0)\,{}_2F_1(a, b; c; z)$이다.

**2단계: 2의 (i).** $z \ne 1$일 때 $\bigl|\frac{z}{z - 1}\bigr| < 1$은 $|z|^2 < |z - 1|^2$과 같고, $|z - 1|^2 = |z|^2 - 2\operatorname{Re} z + 1$이므로 $\operatorname{Re} z < \frac{1}{2}$과 같다. $1 \notin W$이다.

**3단계: 2의 (ii)와 (iii).** $w(z) = \frac{z}{z - 1}$, $b_2 = c - b$, $g(w) = {}_2F_1(a, b_2; c; w)$라 하고 $z \in W$에서 $v(z) = p_{-a}(z)\,g\bigl(w(z)\bigr)$로 두자. 2단계와 복소 미분의 법칙의 (2), (3), (5)에 의해 $v$는 $W$에서 정칙이고 $v(0) = 1$이다.
$$
\begin{gathered}
1 - w = \frac{1}{1 - z}, \\
w' = -\frac{1}{(1 - z)^2}, \quad w'' = -\frac{2}{(1 - z)^3}
\end{gathered}
$$
이므로, $g$와 그 도함수의 $w(z)$에서의 값을 $g$, $g'$, $g''$으로 줄여 쓰면
$$
\begin{aligned}
\frac{v'}{p_{-a}} &= \frac{a}{1 - z}\,g - \frac{1}{(1 - z)^2}\,g', \\
\frac{v''}{p_{-a}} &= \frac{a(a + 1)}{(1 - z)^2}\,g \\
&\quad - \frac{2a + 2}{(1 - z)^3}\,g' + \frac{1}{(1 - z)^4}\,g''
\end{aligned}
$$
이다. 따라서 $L[v]/p_{-a}$에서 $g''$의 계수는 $\frac{z}{(1 - z)^3}$이고, $g'$의 계수는
$$
\begin{aligned}
&-\frac{(2a + 2)z + c - (a + b + 1)z}{(1 - z)^2} \\
&\quad = -\frac{c + (a - b + 1)z}{(1 - z)^2}
\end{aligned}
$$
이며, $g$의 계수는
$$
\begin{aligned}
&\frac{a(a + 1)z + a\bigl(c - (a + b + 1)z\bigr)}{1 - z} \\
&\qquad - ab \\
&\quad = \frac{a(c - bz) - ab(1 - z)}{1 - z} \\
&\quad = \frac{a\,b_2}{1 - z}
\end{aligned}
$$
이다.

한편 $g$가 만족하는 방정식을 $w = w(z)$에서 쓰면
$$
\begin{aligned}
&w(1 - w)\,g'' \\
&\ + \bigl(c - (a + b_2 + 1)w\bigr)g' - a\,b_2\,g = 0
\end{aligned}
$$
이고, $w = -\frac{z}{1 - z}$이므로
$$
\begin{aligned}
&w(1 - w) = -\frac{z}{(1 - z)^2}, \\
&c - (a + b_2 + 1)w \\
&\quad = \frac{c(1 - z) + (a + c - b + 1)z}{1 - z} \\
&\quad = \frac{c + (a - b + 1)z}{1 - z}
\end{aligned}
$$
이다. 이 방정식에 $-\frac{1}{1 - z}$을 곱한 것이 바로 $L[v]/p_{-a} = 0$이다. 곧 $v$는 $W$에서 매개변수가 $a$, $b$, $c$인 초기하 방정식을 만족한다.

$B\bigl(0, \frac{1}{2}\bigr) \subseteq W$이므로 초기하 방정식의 0 에서의 해의 (1)을 $r = \frac{1}{2}$로 쓰면 그 원판에서 $v(z) = {}_2F_1(a, b; c; z)$이다. $U = B(0, 1) \cap W$의 두 점을 잇는 선분은 $B(0, 1)$과 $W$에 모두 들어 있으므로 $U$는 $0$에 대해 별 모양인 열린집합이고, [[star-shaped-open-set|별 모양 열린집합]]의 (2)에 의해 영역이다. [[identity-theorem|일치 정리]]의 (3)에 의해 $U$의 모든 $z$에서 $v(z) = {}_2F_1(a, b; c; z)$이다. 이것이 (ii)이다. $W$도 $0$에 대해 별 모양이므로 영역이고, $U$는 공집합이 아닌 열린집합이므로 같은 정리에서 (iii)이 나온다.

**4단계: 3의 증명.** $t_k = \frac{(-m)^{\overline{k}}\,(c - b)^{\overline{k}}}{c^{\overline{k}}\,k!}$으로 두면 $z \ne 1$에서
$$
\begin{aligned}
&(1 - z)^m \sum_{k=0}^{m} t_k \Bigl(\frac{z}{z - 1}\Bigr)^k \\
&\quad = \sum_{k=0}^{m} (-1)^k\,t_k\,z^k (1 - z)^{m-k}
\end{aligned}
$$
이고 오른쪽은 $z$의 복소 다항함수이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)에 의해 $p_m(z) = (1 - z)^m$이므로, (2)의 (ii)에 의해 이 다항함수는 $U$에서 ${}_2F_1(-m, b; c; z)$와 같다. 둘 다 정함수이므로 일치 정리의 (3)에 의해 모든 $z$에서 같다.
:::

## 예시와 반례

:::example[$\ln 2$의 더 빠른 급수]
예시와 확인 질문에서는 ${}_2F_1$의 첨자를 빼고 $F$로 씁니다. $a = b = 1$, $c = 2$이면 $F(1, 1; 2; z)$의 계수는 $\frac{1}{n + 1}$이고, $|z| < 1$, $z \ne 0$에서 합은 $-\operatorname{Log}(1 - z)/z$입니다. 이 식은 $0$에서의 값을 $1$로 두면 $W$에서 정칙이므로 (2)의 (iii)에 의해 $z = -1$에서도 변환식의 오른쪽과 같습니다. 따라서
$$
\begin{aligned}
\ln 2 &= \frac{1}{2}\,F\Bigl(1, 1; 2; \frac{1}{2}\Bigr) \\
&= \sum_{n=1}^{\infty} \frac{1}{n\,2^n}
\end{aligned}
$$
입니다. 교대급수 $1 - \frac{1}{2} + \frac{1}{3} - \cdots$보다 훨씬 빨리 수렴합니다.
:::

:::example[오일러 변환으로 급수를 끝내기]
$F(3, 1; 2; z)$의 급수는 끝나지 않지만 $c - a = -1$이므로 오일러 변환의 오른쪽은 끝납니다.
$$
\begin{aligned}
&F(3, 1; 2; z) \\
&\quad = \frac{F(-1, 1; 2; z)}{(1 - z)^2} = \frac{1 - \frac{z}{2}}{(1 - z)^2}
\end{aligned}
$$
입니다. $z$의 계수를 견주면 왼쪽은 $\frac{3 \cdot 1}{2} = \frac{3}{2}$이고 오른쪽은 $2 - \frac{1}{2} = \frac{3}{2}$입니다.
:::

:::counterexample[$\operatorname{Re} z \ge \frac{1}{2}$에서는 오른쪽의 급수가 없을 수 있다]
$z = \frac{3}{4}$이면 $F(1, 1; 2; z)$는 수렴하지만 $\frac{z}{z - 1} = -3$이므로 파프 변환의 오른쪽에 있는 $F(1, 1; 2; -3)$의 급수는 발산합니다. 계수가 $\frac{1}{n + 1}$이고 $\frac{3^n}{n + 1}$은 유계가 아니기 때문입니다.
:::

## 확인 질문

:::check[파프 변환을 두 번 쓰기]
$|z| < 1$이고 $\operatorname{Re} z < \frac{1}{2}$일 때 (2)를 두 번 써서 (1)을 얻으십시오. 두 번째에는 급수의 대칭을 써서 $c - b$를 첫 매개변수로 봅니다.

**답.** $w = \frac{z}{z - 1}$이면 $\frac{w}{w - 1} = z$이고 $1 - w = \frac{1}{1 - z}$입니다. $|z| < 1$이므로 (2)의 (i)에 의해 $\operatorname{Re} w < \frac{1}{2}$이고, 따라서
$$
\begin{aligned}
&F(c - b, a; c; w) \\
&\ = \exp\bigl(-(c - b)\operatorname{Log}(1 - w)\bigr) \\
&\quad \cdot F(c - b, c - a; c; z)
\end{aligned}
$$
입니다. $\operatorname{Log}\frac{1}{1 - z} = -\operatorname{Log}(1 - z)$이므로 앞의 인수는 $\exp\bigl((c - b)\operatorname{Log}(1 - z)\bigr)$이고, (2)의 $\exp\bigl(-a\operatorname{Log}(1 - z)\bigr)$과 곱하면 지수가 $c - a - b$가 됩니다.
:::

:::check[$c = b$인 경우]
$b \in P$이고 $c = b$일 때 (1)은 무엇을 말합니까?

**답.** $F(a, b; b; z) = \exp\bigl(-a\operatorname{Log}(1 - z)\bigr)\,F(b - a, 0; b; z)$이고 뒤의 급수는 첫 항만 남아 $1$입니다. 곧 [[hypergeometric-series|초기하급수]]의 (6)의 이항급수입니다.
:::
