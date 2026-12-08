---
title: 갈루아의 뒤집기 정리
title_en: Galois's Reversal Theorem
aliases: [갈루아 정리 (뒤집기), 주기를 뒤집은 수, 순순환 연분수의 뒤집기, Galois's theorem on purely periodic continued fractions, reversed period]
kind: theorem
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 순순환 연분수 x 의 되풀이되는 마디 c₀, c₁, …, c_{ℓ−1} 을 거꾸로 늘어놓은 순순환 연분수의 값을 y 라 하면 x′ = −1/y, y′ = −1/x 이다. 두 수는 수렴분수의 분자와 분모를 맞바꾼 두 이차식의 근이고, 둘 다 환원 이차 무리수이다. 그래서 주기를 뒤집은 수는 x 만으로 정해진다.
requires: [prime-number, real-number-arithmetic, real-order-axioms, order-properties-of-reals, division-theorem, finite-continued-fraction, continued-fraction-convergents, continued-fraction-reversal, infinite-continued-fraction, quadratic-irrational, periodic-continued-fraction, uniqueness-of-continued-fraction-expansion, periodic-implies-quadratic-irrational, reduced-quadratic-irrational]
proof: full
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 循环连分数 절, 纯循环连分数 소절의 첫째 定理（Galois）와 증명, continued-fraction.md:1530–1591; 같은 소절의 例子：√74 的连分数展开, continued-fraction.md:1679–1705"
    checked: original
    note: "출처의 정리(1536–1549행)는 순순환 연분수 x = [a₀, …, a_ℓ] 의 마디를 뒤집은 수를 x′ 로 쓰고 x 와 x′ 이 서로 '倒数负共轭', 곧 x 의 켤레의 역수의 음수가 x′ 이라고 진술한다. 이 항목은 켤레를 α′ 으로 쓰므로 뒤집은 수에는 기호를 두지 않고, 출처의 마디 a₀, …, a_ℓ(ℓ + 1 개)을 c₀, …, c_{ℓ−1}(ℓ 개)로 적는다. 출처의 증명(1551–1591행)은 '최소 주기를 요구하지 않으므로 ℓ > 0 이라 해도 된다'(1552행)고 두어 마디가 둘 이상이 되게 하고, 반序定理의 비 p_ℓ/p_{ℓ−1}, q_ℓ/q_{ℓ−1} 의 두 쪽이 기약분수라는 것(1561행)으로 뒤집은 연분수의 분자와 분모를 얻는다. 이 항목은 연분수의 뒤집기 공식 (2)의 등식을 그대로 쓰므로 기약분수 논법이 필요 없고, 그 등식이 마디가 하나일 때(k = 0)도 성립하므로 마디를 늘리지 않는다. 출처는 뒤집은 수 x′ 에서 y = −1/x′ 을 만들어 y < 0 < x 로 y 가 x 의 다른 근이라고 맺고(1591행), 이 항목은 거꾸로 −1/(x 의 켤레) 가 뒤집은 수의 이차식의 양의 근이라는 것으로 맺는다. 두 이차식(이 항목의 (1))은 출처의 1576행과 1588행의 식과 같다. (3)의 '둘 다 환원'은 출처의 순순환 판정 증명 첫 문단(1599행)이 이 정리에서 이끌어 내는 것과 같다. 확인 질문 '마디가 앞뒤로 같은 $x = [\\overline{2; 1, 2}]$에서 $xx'$은?'은 출처의 √74 예(1679–1705행)의 끝 문단(1705행)과 같은 발상이다: 그 문단은 완전몫 r_k 와 r_{L+1−k} 의 순환 부분이 서로 거꾸로여서 서로 '倒数负共轭'이고, 순환마디의 길이 L 이 홀수이면 가운데 완전몫이 자기 자신과 '倒数负共轭'라고 적는다(그 예에서 r_3 = (5 + √74)/7 의 마디는 1, 1, 16, 1, 1 이다)."
  - ref: stein-elementary-number-theory
    loc: 5.5절 Quadratic Irrationals, Definition 5.5.1 다음 문단 (p.111)
    checked: original
    note: "반례 '순순환이 아닌 $\\sqrt{2} = [1; \\overline{2}]$'의 √2 의 연분수 [1, 2, 2, 2, 2, 2, …] 는 출처 p.111 의 문단에 그대로 있다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이다. 유한 연분수와 그 값은 [[finite-continued-fraction|유한 연분수]]의 것, 수렴분수의 분자와 분모 $p_k$, $q_k$($k \ge -1$)는 [[continued-fraction-convergents|수렴분수와 점화식]]의 (6)의 것이고, 무한 단순 연분수와 그 값은 [[infinite-continued-fraction|무한 단순 연분수]]의 것이다. 순순환 연분수와 기호 $[\overline{c_0; c_1, \dots, c_{\ell - 1}}]$는 [[periodic-continued-fraction|주기 연분수]]의 것이고, 이차 무리수와 그 켤레 $\alpha'$은 [[quadratic-irrational|이차 무리수]]의 것, 환원 이차 무리수는 [[reduced-quadratic-irrational|환원 이차 무리수]]의 것이다.

**설정.** $\ell$을 자연수, $c_0, c_1, \dots, c_{\ell - 1}$을 자연수라 하고
$$
\begin{aligned}
x &= [\overline{c_0; c_1, \dots, c_{\ell - 1}}], \\
y &= [\overline{c_{\ell - 1}; c_{\ell - 2}, \dots, c_0}]
\end{aligned}
$$
로 두자. 곧 $y$는 $0 \le j \le \ell - 1$에서 $c^{*}_j = c_{\ell - 1 - j}$로 둔 순순환 연분수 $[\overline{c^{*}_0; c^{*}_1, \dots, c^{*}_{\ell - 1}}]$의 값이다. $y$를 $x$의 **주기를 뒤집은 수**라 한다(마디 $c_0, \dots, c_{\ell - 1}$에 대하여). $p_k$, $q_k$는 $x$의 연분수 $[\overline{c_0; c_1, \dots, c_{\ell - 1}}]$의 것이다.

다음이 성립한다.

1. (두 이차식) $p_{\ell - 1}$, $p_{\ell - 2}$, $q_{\ell - 1}$, $q_{\ell - 2}$는 정수이고 $p_{\ell - 2} \ge 1$, $q_{\ell - 1} \ge 1$이다. $x$와 $y$는 이차 무리수이고, 모든 실수 $t$에 대하여
   $$
   \begin{aligned}
   &q_{\ell - 1} t^2 + (q_{\ell - 2} - p_{\ell - 1}) t - p_{\ell - 2} \\
   &\quad = q_{\ell - 1}(t - x)(t - x'), \\
   &p_{\ell - 2} t^2 + (q_{\ell - 2} - p_{\ell - 1}) t - q_{\ell - 1} \\
   &\quad = p_{\ell - 2}(t - y)(t - y')
   \end{aligned}
   $$
   이다.
2. (뒤집기) $x' < 0$, $y' < 0$이고
   $$
   x' = -\frac{1}{y}, \quad y' = -\frac{1}{x}
   $$
   이다. 따라서 $y = -\dfrac{1}{x'}$이고, 주기를 뒤집은 수는 $x$만으로 정해진다. 곧 값이 $x$인 순순환 연분수의 $0$부터 통하는 주기 $\ell$과 그 마디를 어떻게 잡아도 그 마디를 거꾸로 늘어놓은 순순환 연분수의 값은 $-\dfrac{1}{x'}$이다.
3. (환원) $x$와 $y$는 환원 이차 무리수이다.
:::

:::english
Arithmetic and order of real numbers are those of [[real-number-arithmetic]], [[real-order-axioms]] and [[order-properties-of-reals]]. Finite continued fractions and their values are those of [[finite-continued-fraction]], the numerators and denominators $p_k$, $q_k$ ($k \ge -1$) of convergents are those of (6) of [[continued-fraction-convergents]], and infinite simple continued fractions and their values are those of [[infinite-continued-fraction]]. Purely periodic continued fractions and the notation $[\overline{c_0; c_1, \dots, c_{\ell - 1}}]$ are those of [[periodic-continued-fraction]], quadratic irrationals and their conjugates $\alpha'$ are those of [[quadratic-irrational]], and reduced quadratic irrationals are those of [[reduced-quadratic-irrational]].

**Setting.** Let $\ell$ be a natural number, let $c_0, c_1, \dots, c_{\ell - 1}$ be natural numbers, and put
$$
\begin{aligned}
x &= [\overline{c_0; c_1, \dots, c_{\ell - 1}}], \\
y &= [\overline{c_{\ell - 1}; c_{\ell - 2}, \dots, c_0}].
\end{aligned}
$$
That is, $y$ is the value of the purely periodic continued fraction $[\overline{c^{*}_0; c^{*}_1, \dots, c^{*}_{\ell - 1}}]$ with $c^{*}_j = c_{\ell - 1 - j}$ for $0 \le j \le \ell - 1$. We call $y$ the **number with the reversed period** of $x$ (with respect to the block $c_0, \dots, c_{\ell - 1}$). Let $p_k$, $q_k$ be those of the continued fraction $[\overline{c_0; c_1, \dots, c_{\ell - 1}}]$ of $x$.

The following hold.

1. (Two quadratics) $p_{\ell - 1}$, $p_{\ell - 2}$, $q_{\ell - 1}$, $q_{\ell - 2}$ are integers with $p_{\ell - 2} \ge 1$ and $q_{\ell - 1} \ge 1$. The numbers $x$ and $y$ are quadratic irrationals, and for every real $t$,
   $$
   \begin{aligned}
   &q_{\ell - 1} t^2 + (q_{\ell - 2} - p_{\ell - 1}) t - p_{\ell - 2} \\
   &\quad = q_{\ell - 1}(t - x)(t - x'), \\
   &p_{\ell - 2} t^2 + (q_{\ell - 2} - p_{\ell - 1}) t - q_{\ell - 1} \\
   &\quad = p_{\ell - 2}(t - y)(t - y').
   \end{aligned}
   $$
2. (Reversal) $x' < 0$, $y' < 0$, and
   $$
   x' = -\frac{1}{y}, \quad y' = -\frac{1}{x}.
   $$
   Hence $y = -\dfrac{1}{x'}$, and the number with the reversed period is determined by $x$ alone: however one chooses a period $\ell$ valid from $0$ and its block for a purely periodic continued fraction with value $x$, the value of the purely periodic continued fraction with that block in reverse order is $-\dfrac{1}{x'}$.
3. (Reduced) $x$ and $y$ are reduced quadratic irrationals.
:::

## 직관

순순환 연분수는 마디 $c_0, c_1, \dots, c_{\ell - 1}$을 원 모양으로 끝없이 도는 열입니다. 구슬을 꿴 목걸이를 떠올리면, $c_0$부터 시계 방향으로 읽은 것이 $x$이고, $c_0$ 바로 앞의 구슬 $c_{\ell - 1}$부터 반대 방향으로 읽은 것이 $y$입니다. 읽기 시작하는 구슬을 바꾸면 $x$의 꼬리(완전몫)가 되고, 읽는 방향을 바꾸면 이 정리가 말하는 수가 됩니다. 목걸이의 구슬이 같다는 것이 마디가 같다는 것에, 처음부터 돌고 있다는 것이 순순환이라는 것에 해당합니다.

정리는 방향을 바꾸는 일이 켤레를 거쳐 $y = -\dfrac{1}{x'}$로 적힌다고 말합니다. 근거는 수렴분수의 분자와 분모가 뒤집기에서 자리를 바꾼다는 [[continued-fraction-reversal|연분수의 뒤집기 공식]]의 등식입니다. 그래서 $x$의 이차식과 $y$의 이차식은 계수를 거꾸로 늘어놓고 부호를 바꾼 꼴이 되고, 한쪽의 근 $t$에서 $-\dfrac{1}{t}$이 다른 쪽의 근이 됩니다.

$x$와 $y$는 둘 다 $1$보다 크므로 $x' = -\dfrac{1}{y}$은 $-1$과 $0$ 사이에 있습니다. 순순환 연분수의 값은 늘 환원 이차 무리수라는 것이 여기서 나오고, 이 단원의 [[galois-purely-periodic-criterion|갈루아의 순순환 판정]]이 그 역을 보입니다.

## 증명

:::idea
[[periodic-implies-quadratic-irrational|주기 연분수는 이차 무리수 (오일러)]]의 (1)로 $x$와 $y$의 이차식을 얻고, [[continued-fraction-reversal|연분수의 뒤집기 공식]]의 (2)로 $y$의 이차식의 계수를 $x$의 $p$, $q$로 바꾼다. 두 이차식 $f$, $g$는 $t \ne 0$에서 $t^2 f\!\left(-\dfrac{1}{t}\right) = -g(t)$를 만족하므로 $-\dfrac{1}{x'}$은 $g$의 근이고, 양수이므로 음수인 근 $y'$이 아니라 $y$이다.
:::

:::hint
$x$의 이차식의 상수항과 최고차계수의 비는 $xx'$이다. 그 부호에서 $x'$의 부호를 읽는다.
:::

:::hint
$y$의 마디를 다시 뒤집으면 $x$의 마디가 된다. 그래서 $x' = -\dfrac{1}{y}$을 보이는 논법을 $y$에 그대로 쓰면 $y' = -\dfrac{1}{x}$이 된다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)은 [[prime-number|소수]]의 진술에서 받아들인 것이고, 정수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 실수의 부등식으로 쓴다. [[order-properties-of-reals|실수의 순서의 성질]]의 번호는 "순서 (6)(i)"처럼 짚고, [[periodic-implies-quadratic-irrational|주기 연분수는 이차 무리수 (오일러)]]의 번호는 "오일러 (1)(ii)"처럼 짚는다.

**마디와 앞 항.** $x$의 연분수, 곧 기호 $[\overline{c_0; c_1, \dots, c_{\ell - 1}}]$의 열을 $a$라 하자. [[periodic-continued-fraction|주기 연분수]]의 (1)에 의해 $a$는 무한 단순 연분수이고 $0$부터 주기 $\ell$을 갖는다. $0 \le j \le \ell - 1$이면 $j = 0 \cdot \ell + j$이고 $0 \le j < \ell$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $j$를 $\ell$로 나눈 나머지는 $j$이고, 기호의 정의에 의해 $a_j = c_j$이다. 같은 이유로 $y$의 연분수의 열 $b$는 무한 단순 연분수이고 $0$부터 주기 $\ell$을 가지며, $0 \le j \le \ell - 1$에서 $b_j = c^{*}_j = c_{\ell - 1 - j}$이다. $b$의 $p$, $q$를 $\tilde p_k$, $\tilde q_k$로 쓰자.

**(1)** 오일러 (1)(i)과 (1)(ii)를 $a$에 쓰면 $p_{\ell - 1}$, $p_{\ell - 2}$, $q_{\ell - 1}$, $q_{\ell - 2}$는 정수이고 $q_{\ell - 1} \ge 1$이며, $x$는 이차 무리수이고
$$
\begin{aligned}
f(t) &= q_{\ell - 1} t^2 + (q_{\ell - 2} - p_{\ell - 1}) t \\
&\quad - p_{\ell - 2} \\
&= q_{\ell - 1}(t - x)(t - x')
\end{aligned}
$$
가 모든 실수 $t$에서 성립한다. 같은 것을 $b$에 쓰면 $y$는 이차 무리수이고, 모든 실수 $t$에서
$$
\begin{aligned}
&\tilde q_{\ell - 1} t^2 + (\tilde q_{\ell - 2} - \tilde p_{\ell - 1}) t - \tilde p_{\ell - 2} \\
&\quad = \tilde q_{\ell - 1}(t - y)(t - y')
\end{aligned}
$$
이다.

$\tilde p$, $\tilde q$를 $p$, $q$로 바꾼다. [[continued-fraction-convergents|수렴분수와 점화식]]의 (6)에 의해 $-1 \le k \le \ell - 1$인 $p_k$, $q_k$는 유한 연분수 $a_0, \dots, a_{\ell - 1}$, 곧 $c_0, \dots, c_{\ell - 1}$의 것이고, $\tilde p_k$, $\tilde q_k$는 유한 연분수 $c_{\ell - 1}, \dots, c_0$의 것이다. [[continued-fraction-reversal|연분수의 뒤집기 공식]]의 (2)를 $k = \ell - 1$과 유한 연분수 $c_0, \dots, c_{\ell - 1}$에 쓴다($\ell - 1 \ge 1$이면 필요한 조건 $c_0 > 0$은 $c_0$이 자연수이므로 성립한다). 그 항목의 $b_j = c_{\ell - 1 - j}$는 위의 $c^{*}_j$이므로
$$
\begin{gathered}
\tilde p_{\ell - 1} = p_{\ell - 1}, \quad \tilde q_{\ell - 1} = p_{\ell - 2}, \\
\tilde p_{\ell - 2} = q_{\ell - 1}, \quad \tilde q_{\ell - 2} = q_{\ell - 2}
\end{gathered}
$$
이다. 위의 식에 넣으면
$$
\begin{aligned}
g(t) &= p_{\ell - 2} t^2 + (q_{\ell - 2} - p_{\ell - 1}) t \\
&\quad - q_{\ell - 1} \\
&= p_{\ell - 2}(t - y)(t - y')
\end{aligned}
$$
가 모든 실수 $t$에서 성립한다.

$p_{\ell - 2} \ge 1$을 보인다. $\ell = 1$이면 $p_{\ell - 2} = p_{-1} = 1$이다. $\ell \ge 2$이면 $\ell - 2 \ge 0$이고 $a_0 = c_0 > 0$이므로 [[continued-fraction-convergents|수렴분수와 점화식]]의 (2)(그 항목의 (6)에 의해 무한 열에서도 성립한다)에 의해 $p_{\ell - 2} > 0$이다. 정수이므로 (Z1)에 의해 $p_{\ell - 2} \ge 1$이다.

**(2)** 먼저 부호를 본다. $f(0) = -p_{\ell - 2}$이고 $f(0) = q_{\ell - 1} x x'$이므로 $q_{\ell - 1} x x' = -p_{\ell - 2} < 0$이다. $x' \ge 0$이면 [[periodic-continued-fraction|주기 연분수]]의 (1)에 의해 $x > 1 > 0$이므로 순서 (4)(iv)에 의해 $x x' \ge 0$이고, $q_{\ell - 1} > 0$이므로 $q_{\ell - 1} x x' \ge 0$이 되어 어긋난다. 따라서 $x' < 0$이다. 같은 방법으로 $g(0) = -q_{\ell - 1} = p_{\ell - 2} y y'$이고 $y > 1 > 0$이므로 $y' < 0$이다.

다음으로, $t \ne 0$인 실수 $t$에서
$$
\begin{aligned}
t^2 f\!\left(-\frac{1}{t}\right) &= q_{\ell - 1} - (q_{\ell - 2} - p_{\ell - 1}) t \\
&\quad - p_{\ell - 2} t^2 \\
&= -g(t)
\end{aligned}
$$
이다(첫 등호는 $t^2 \cdot \dfrac{1}{t^2} = 1$, $t^2 \cdot \dfrac{1}{t} = t$에서, 둘째 등호는 $g$의 정의에서). $x' \ne 0$이므로 $s = -\dfrac{1}{x'}$로 두면 $s \ne 0$이고 $-\dfrac{1}{s} = x'$이다. $f(x') = q_{\ell - 1}(x' - x)(x' - x') = 0$이므로 $g(s) = -s^2 f(x') = 0$이다. 따라서 $p_{\ell - 2}(s - y)(s - y') = 0$이고 $p_{\ell - 2} \ne 0$이므로 $s = y$이거나 $s = y'$이다. $x' < 0$이므로 순서 (6)(i)에 의해 $\dfrac{1}{x'} < 0$이고, 순서 (3)(ii)에 의해 $s > 0$이다. $y' < 0 < s$이므로 순서 (1)(v)와 (1)(i)에 의해 $s \ne y'$이고, 따라서 $s = y$, 곧 $y = -\dfrac{1}{x'}$이다. $y \ne 0$이므로 양변의 역수를 취하면 $x' = -\dfrac{1}{y}$이다.

위의 논법은 $c_0, \dots, c_{\ell - 1}$이 자연수라는 것만 썼다. 이것을 자연수 $c^{*}_0, \dots, c^{*}_{\ell - 1}$에 쓰면, 그 기호의 값은 $y$이고, 그 마디를 거꾸로 늘어놓은 $c^{*}_{\ell - 1 - j} = c_{\ell - 1 - (\ell - 1 - j)} = c_j$의 기호의 값은 $x$이다. 따라서 $y' = -\dfrac{1}{x}$이다.

마지막 문장을 본다. 값이 $x$인 순순환 연분수는 [[uniqueness-of-continued-fraction-expansion|무한 단순 연분수 표현의 유일성]]의 (2)에 의해 $a$ 하나뿐이다. $a$가 $0$부터 주기 $\tilde\ell$을 가지면 주기 연분수의 (1)에 의해 $a$는 마디 $a_0, \dots, a_{\tilde\ell - 1}$로 쓴 기호의 열과 같고, 위에서 보인 것을 이 마디에 쓰면 그 마디를 거꾸로 늘어놓은 순순환 연분수의 값은 $-\dfrac{1}{x'}$이다.

**(3)** [[periodic-continued-fraction|주기 연분수]]의 (1)에 의해 $x > 1$, $y > 1$이다. $y > 1 > 0$이므로 순서 (6)(ii)에 의해 $0 < \dfrac{1}{y} < 1$이고, 순서 (3)(iii)에 의해 $-1 < -\dfrac{1}{y} < 0$, 곧 $-1 < x' < 0$이다. (1)에 의해 $x$는 이차 무리수이므로 [[reduced-quadratic-irrational|환원 이차 무리수]]의 정의에 의해 $x$는 환원이다. $y' = -\dfrac{1}{x}$과 $x > 1$에서 같은 방법으로 $y$도 환원이다. $\blacksquare$
:::

## 예시와 반례

:::example[$[\overline{1; 2, 3}]$과 $[\overline{3; 2, 1}]$]
$c_0, c_1, c_2 = 1, 2, 3$이면 $\ell = 3$입니다. 점화식으로 $p_{-1} = 1$, $p_0 = 1$, $p_1 = 2 \cdot 1 + 1 = 3$, $p_2 = 3 \cdot 3 + 1 = 10$이고 $q_{-1} = 0$, $q_0 = 1$, $q_1 = 2$, $q_2 = 3 \cdot 2 + 1 = 7$입니다. (1)의 두 이차식은
$$
\begin{gathered}
7t^2 - 8t - 3, \\
3t^2 - 8t - 7
\end{gathered}
$$
입니다. 근의 공식으로 첫째의 근은 $\dfrac{4 \pm \sqrt{37}}{7}$, 둘째의 근은 $\dfrac{4 \pm \sqrt{37}}{3}$이고, $x$, $y$는 $1$보다 크므로
$$
x = \frac{4 + \sqrt{37}}{7}, \quad y = \frac{4 + \sqrt{37}}{3}
$$
입니다. (2)를 확인하면
$$
\begin{aligned}
-\frac{1}{x'} &= \frac{7}{\sqrt{37} - 4} = \frac{7(\sqrt{37} + 4)}{21} \\
&= \frac{4 + \sqrt{37}}{3} = y
\end{aligned}
$$
입니다. $\sqrt{37} \approx 6.083$이므로 $x \approx 1.440$, $x' \approx -0.298$, $y \approx 3.361$, $y' \approx -0.694$이고 (3)대로 둘 다 환원입니다. $y$의 수렴분수를 직접 계산하면 $\tilde p_1 = 2 \cdot 3 + 1 = 7 = q_2$, $\tilde q_1 = 2 = q_1$, $\tilde p_2 = 1 \cdot 7 + 3 = 10 = p_2$, $\tilde q_2 = 1 \cdot 2 + 1 = 3 = p_1$이어서 증명의 자리바꿈이 그대로 보입니다.

$x$의 꼬리는 $[\overline{1; 2, 3}]$, $[\overline{2; 3, 1}]$, $[\overline{3; 1, 2}]$의 셋이 되풀이되는데, $y = [\overline{3; 2, 1}]$은 그 가운데 어느 것도 아닙니다. 이 예에서는 마디를 거꾸로 읽는 것이 읽기 시작하는 자리를 옮기는 것과 다릅니다. 마디가 둘 이하이거나 아래 확인 질문처럼 앞뒤로 같으면, 주기를 뒤집은 수는 $x$의 꼬리 가운데 하나가 됩니다.
:::

:::counterexample[순순환이 아닌 $\sqrt{2} = [1; \overline{2}]$]
정리의 가정은 순순환입니다. $\sqrt{2}$의 연분수 $[1; \overline{2}]$에서 첫 항을 무시하고 되풀이되는 마디 $2$만 뒤집으면 $[\overline{2}]$이고, (1)의 첫째 식을 $\ell = 1$, $c_0 = 2$에 쓰면 $t^2 - 2t - 1$의 양의 근이므로 $[\overline{2}] = 1 + \sqrt{2}$입니다. 그런데 $-\dfrac{1}{(\sqrt{2})'} = \dfrac{1}{\sqrt{2}} \approx 0.707$이어서 $1 + \sqrt{2}$와 다릅니다. $1$보다 작은 수이므로 어떤 순순환 연분수의 값도 아닙니다. 실제로 $\sqrt{2}$의 켤레 $-\sqrt{2}$는 $-1$보다 작아서 $\sqrt{2}$는 환원이 아니고, 순순환이 아닌 수에서는 (3)의 결론도 성립하지 않습니다.
:::

## 역사와 맥락

OI Wiki의 연분수 문서는 순순환 연분수의 마디를 뒤집은 수와 원래 수가 서로 "켤레의 역수의 음수"라는 이 정리를 갈루아(Galois)의 정리로 소개하고, 갈루아가 이 관찰을 써서 순순환 판정을 얻었다고 적는다.

## 확인 질문

:::check[마디가 앞뒤로 같은 $x = [\overline{2; 1, 2}]$에서 $xx'$은?]
마디 $2, 1, 2$를 거꾸로 늘어놓아도 $2, 1, 2$이므로 $y = x$이고, (2)에 의해 $x' = -\dfrac{1}{x}$, 곧 $xx' = -1$입니다. 직접 확인하면 $p_0 = 2$, $p_1 = 3$, $p_2 = 8$, $q_0 = 1$, $q_1 = 1$, $q_2 = 3$이므로 $x$는 $3t^2 - 7t - 3$의 양의 근 $\dfrac{7 + \sqrt{85}}{6}$이고, $xx' = \dfrac{49 - 85}{36} = -1$입니다.
:::

:::check[$r = [\overline{2; 3, 1}]$의 주기를 뒤집은 수는 $-\dfrac{1}{r'}$과 같은가?]
같습니다. $c = 2, 3, 1$에서 $p_2 = 9$, $p_1 = 7$, $q_2 = 4$, $q_1 = 3$이므로 $r$은 $4t^2 - 6t - 7$의 양의 근 $\dfrac{3 + \sqrt{37}}{4}$이고, $-\dfrac{1}{r'} = \dfrac{4}{\sqrt{37} - 3} = \dfrac{4(\sqrt{37} + 3)}{28} = \dfrac{3 + \sqrt{37}}{7}$입니다. 주기를 뒤집은 수 $[\overline{1; 3, 2}]$는 $p_2 = 9$, $p_1 = 4$, $q_2 = 7$, $q_1 = 3$에서 $7t^2 - 6t - 4$의 양의 근이고, 그 근은 $\dfrac{3 + \sqrt{37}}{7}$입니다.
:::
