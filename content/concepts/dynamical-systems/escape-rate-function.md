---
title: 탈출 속도 함수
title_en: The Escape Rate Function
aliases: [줄리아 집합의 그린 함수, 채워진 줄리아 집합의 퍼텐셜, escape rate function, "Green's function of the filled Julia set", canonical potential function]
kind: theorem
field: dynamical-systems
msc: ["37F10", "31A05"]
level: undergrad
summary: "z²+c 를 n 번 반복한 값의 크기를 로그로 재고 2ⁿ 으로 나눈 수가 평면 전체에서 고르게 수렴함을 증명한다. 극한인 탈출 속도 함수는 연속이고, 채워진 줄리아 집합에서 0 이고 그 밖에서 양수이며, z²+c 를 한 번 적용하면 두 배가 된다."
requires: [filled-julia-set, complex-number, modulus-of-complex-number, complex-plane-as-metric-space, compact-space, iterates-of-a-map, natural-logarithm, uniform-convergence, continuous-map, absolute-value, laws-of-logarithm, uniformly-cauchy-sequence-of-maps, uniform-limit-of-continuous-maps, julia-set, mathematical-induction, complex-triangle-inequality, exponential-function, continuity-of-complex-operations, open-set-in-metric-space]
proof: full
sources:
  - ref: milnor-one-complex-variable
    loc: "§17 The Filled Julia Set, 17.1 Lemma 의 증명 뒤의 문단 (PDF pp.86–87, 절 안의 쪽 17-1, 17-2)"
    checked: original
    note: "출처는 차수가 d 인 다항함수 f 에 대하여 canonical potential function 또는 Green's function 이라 부르는 함수 G 를 무한대 가까이의 좌표로 정하고, G(f(z)) = d·G(z)를 만족하도록 평면 전체로 넓힌다. 그 값이 log⁺|fⁿ(z)| 를 dⁿ 으로 나눈 것의 극한이라는 식도 적는다. 이 항목은 d = 2 인 경우이고 그 극한의 식을 정의로 삼는다. 출처는 G 의 연속 등의 확인을 독자에게 맡긴다. 여기의 증명은 이웃한 두 항의 차를 어림하는 것으로 이 사이트의 도구로 썼다. (4)는 뒤 항목이 쓰는 꼴로 적은 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
함수 $f_c(z) = z^2 + c$와 채워진 줄리아 집합 $\mathrm{K}_c$는 [[filled-julia-set|z²+c 의 채워진 줄리아 집합]]의 것이다. 복소수는 [[complex-number]], 절댓값은 [[modulus-of-complex-number]], $\mathbb{C}$의 거리와 위상은 [[complex-plane-as-metric-space|복소평면의 거리]], 콤팩트 부분집합은 [[compact-space]]의 것이다. 반복 $f^n$은 [[iterates-of-a-map|함수의 반복과 궤도]], 자연로그 $\ln$은 [[natural-logarithm]], 고른 수렴은 [[uniform-convergence|고른 수렴]], 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 최댓값 $\max\{a, b\}$는 [[absolute-value]]의 것이다.

$0$ 이상인 실수 $r$에 대하여 $\ln^{+} r = \ln \max\{1, r\}$로 쓴다. 이 수는 $0$ 이상이고, $r \ge 1$이면 $\ln r$, $r \le 1$이면 $0$이다. 아래에서 $c$는 복소수이고 $A_c = \ln(1 + |c|)$이다. $n$은 따로 말하지 않으면 $0$ 이상인 정수이다.

**탈출 속도 함수.** 아래 (1)에 의해 모든 복소수 $z$에서 극한
$$
\operatorname{grn}_c(z) = \lim_{n \to \infty} 2^{-n} \ln^{+} |f_c^n(z)|
$$
이 있다. 이렇게 정한 함수 $\operatorname{grn}_c : \mathbb{C} \to \mathbb{R}$를 $f_c$의 **탈출 속도 함수**(escape rate function)라 한다.

다음이 성립한다.

1. (고른 수렴) 모든 복소수 $z$에서 위의 극한이 있고, 모든 $n$에서
   $$
   \begin{aligned}
   &\bigl|\, 2^{-n} \ln^{+} |f_c^n(z)| - \operatorname{grn}_c(z) \,\bigr| \\
   &\quad \le 2^{-n} A_c
   \end{aligned}
   $$
   이다. 따라서 수렴은 $\mathbb{C}$에서 고르고, $\operatorname{grn}_c$는 값이 $0$ 이상인 연속함수이다.
2. (한 번 적용하면 두 배) 모든 복소수 $z$에서 $\operatorname{grn}_c(f_c(z)) = 2 \operatorname{grn}_c(z)$이다.
3. ($0$이 되는 곳) $\mathrm{K}_c = \{z \in \mathbb{C} : \operatorname{grn}_c(z) = 0\}$이다. 곧 $z \notin \mathrm{K}_c$이면 $\operatorname{grn}_c(z) > 0$이다.
4. (어느 점과의 거리로 재어도 같다) $L$이 $\mathbb{C}$의 콤팩트 부분집합이고 $L \cap \mathrm{K}_c = \emptyset$이며, $B \ge 0$과 $\varepsilon > 0$이 실수라 하자. 그러면 자연수 $N$이 있어, $n \ge N$인 모든 자연수 $n$과 $L$의 모든 $z$, $|w| \le B$인 모든 복소수 $w$에서 $f_c^n(z) \ne w$이고
   $$
   \begin{aligned}
   &\bigl|\, 2^{-n} \ln |f_c^n(z) - w| - \operatorname{grn}_c(z) \,\bigr| \\
   &\quad < \varepsilon
   \end{aligned}
   $$
   이다.
5. (작은 값의 집합) 모든 복소수 $z$에서 $|\ln^{+} |z| - \operatorname{grn}_c(z)| \le A_c$이다. $t > 0$인 실수 $t$에 대하여 $\{z \in \mathbb{C} : \operatorname{grn}_c(z) < t\}$는 $\mathrm{K}_c$를 포함하는 유계인 열린집합이다.
:::

:::english
The function $f_c(z) = z^2 + c$ and the filled Julia set $\mathrm{K}_c$ are those of the entry on the filled Julia set of $z^2 + c$. Complex numbers, moduli, the metric and topology of $\mathbb{C}$, and compact subsets are those of the entries on complex numbers, the modulus, the metric of the complex plane, and compact spaces. Iterates $f^n$ are those of the entry on iterates and orbits of a map, the natural logarithm $\ln$ that of the entry on the natural logarithm, uniform convergence that of the entry on uniform convergence, and continuity that of the entry on continuous maps between topological spaces. The maximum $\max\{a, b\}$ is that of the entry on absolute values.

For a real number $r \ge 0$ we write $\ln^{+} r = \ln \max\{1, r\}$. This number is nonnegative; it is $\ln r$ if $r \ge 1$ and $0$ if $r \le 1$. Below, $c$ is a complex number and $A_c = \ln(1 + |c|)$. Unless stated otherwise, $n$ is a nonnegative integer.

**The escape rate function.** By (1) below, the limit
$$
\operatorname{grn}_c(z) = \lim_{n \to \infty} 2^{-n} \ln^{+} |f_c^n(z)|
$$
exists for every complex number $z$. The function $\operatorname{grn}_c : \mathbb{C} \to \mathbb{R}$ so defined is called the **escape rate function** of $f_c$.

The following hold.

1. (Uniform convergence) The limit above exists for every complex number $z$, and for every $n$
   $$
   \begin{aligned}
   &\bigl|\, 2^{-n} \ln^{+} |f_c^n(z)| - \operatorname{grn}_c(z) \,\bigr| \\
   &\quad \le 2^{-n} A_c.
   \end{aligned}
   $$
   Hence the convergence is uniform on $\mathbb{C}$, and $\operatorname{grn}_c$ is a continuous function with nonnegative values.
2. (One application doubles it) $\operatorname{grn}_c(f_c(z)) = 2 \operatorname{grn}_c(z)$ for every complex number $z$.
3. (Where it vanishes) $\mathrm{K}_c = \{z \in \mathbb{C} : \operatorname{grn}_c(z) = 0\}$. That is, if $z \notin \mathrm{K}_c$, then $\operatorname{grn}_c(z) > 0$.
4. (Distances to any point give the same rate) Let $L$ be a compact subset of $\mathbb{C}$ with $L \cap \mathrm{K}_c = \emptyset$, and let $B \ge 0$ and $\varepsilon > 0$ be real numbers. Then there is a natural number $N$ such that, for every natural number $n \ge N$, every $z$ in $L$ and every complex number $w$ with $|w| \le B$, we have $f_c^n(z) \ne w$ and
   $$
   \begin{aligned}
   &\bigl|\, 2^{-n} \ln |f_c^n(z) - w| - \operatorname{grn}_c(z) \,\bigr| \\
   &\quad < \varepsilon.
   \end{aligned}
   $$
5. (Sets of small values) $|\ln^{+} |z| - \operatorname{grn}_c(z)| \le A_c$ for every complex number $z$. For a real number $t > 0$, the set $\{z \in \mathbb{C} : \operatorname{grn}_c(z) < t\}$ is a bounded open set containing $\mathrm{K}_c$.
:::

## 직관

$\mathrm{K}_c$ 밖의 점은 모두 끝없이 멀어지지만, 늦게 떠나는 점도 있고 바로 떠나는 점도 있습니다. 탈출 속도 함수는 이 차이를 수 하나로 잽니다.

크기가 큰 점 $z$에서는 $f_c(z)$가 거의 $z^2$이므로 절댓값의 로그가 한 번에 거의 두 배가 됩니다. $n$번 뒤의 로그는 약 $2^n$배이므로 $2^n$으로 나누면 일정한 수에 가까워집니다. (1)의 증명은 "거의"의 오차를 한 번에 $A_c$ 이하로 누르고, 그 오차가 $2^n$으로 나뉘어 빠르게 작아지는 것을 이용합니다. 오차의 크기가 $z$와 상관없으므로 수렴이 고릅니다.

$\ln$ 대신 $\ln^{+}$를 쓰는 것은 $\mathrm{K}_c$의 점 때문입니다. 유계로 남는 궤도는 $0$을 지날 수 있고, 거기서는 로그의 값이 없습니다. 작은 크기를 모두 $0$으로 읽으면 $\mathrm{K}_c$에서 극한이 $0$이 됩니다.

(4)는 $n$번 뒤의 위치를 원점이 아니라 유계인 범위의 다른 점 $w$에서 재어도 속도가 같다는 말입니다. 아주 먼 곳에서는 $w$와 원점의 차이가 보이지 않기 때문입니다. $w$가 $z$나 $n$에 따라 달라도 되도록 $N$을 $w$와 상관없이 잡았습니다. [[preimages-are-dense-in-the-julia-set|역상의 조밀성]]의 증명이 이 꼴을 씁니다.

## 증명

:::idea
$\ln^{+}|z^2 + c|$와 $2\ln^{+}|z|$의 차이는 $z$와 상관없이 $\ln(1 + |c|)$ 이하이다. 그래서 $2^{-n}\ln^{+}|f_c^n(z)|$의 이웃한 두 항의 차이는 $2^{-n-1}A_c$ 이하이고, 이 열은 고르게 코시이다.
:::

:::hint
$\max\{1, |z^2 + c|\}$와 $\max\{1, |z|\}^2$을 서로 $(1 + |c|)$배로 누를 수 있는지 살펴보세요.
:::

:::proof
$f_c$를 $f$로, $A_c$를 $A$로 쓰고, $0$ 이상인 정수 $n$과 복소수 $z$에 대하여 $g_n(z) = 2^{-n} \ln^{+}|f^n(z)|$로 두자. "채워진 (n)"은 [[filled-julia-set|z²+c 의 채워진 줄리아 집합]]의 번호이다. $\ln$은 순증가이고([[natural-logarithm]]의 (3)) 곱을 합으로 바꾼다([[laws-of-logarithm|로그의 성질]]의 (1), (3)).

(가) *모든 복소수 $z$에서 $\bigl|\ln^{+}|f(z)| - 2\ln^{+}|z|\bigr| \le A$이다.* $x = \max\{1, |z|\}$, $y = \max\{1, |f(z)|\}$로 두자. $|z^2 + c| \le |z|^2 + |c| \le (1 + |c|)x^2$이고 $1 \le (1 + |c|)x^2$이므로 $y \le (1 + |c|)x^2$이다. 또 $|z|^2 \le |z^2 + c| + |c| \le (1 + |c|)y$이고 $1 \le (1 + |c|)y$이므로 $x^2 \le (1 + |c|)y$이다. 두 부등식에 로그를 취하면 된다.

**1의 증명.** (가)를 $f^n(z)$에 쓰고 $2^{-n-1}$을 곱하면 모든 $n$에서 $|g_{n+1}(z) - g_n(z)| \le 2^{-n-1}A = (2^{-n} - 2^{-n-1})A$이다. 삼각부등식과 $m$에 대한 귀납법으로 $n \le m$인 모든 $m$에서
$$
|g_m(z) - g_n(z)| \le (2^{-n} - 2^{-m})A
$$
이다. 오른쪽은 $2^{-n}A$ 이하이고 $z$와 상관없으므로 $(g_n)$은 고르게 코시이다. [[uniformly-cauchy-sequence-of-maps|고르게 코시인 사상의 열]]의 (4)에 의해 $(g_n)$은 어떤 함수 $\mathbb{C} \to \mathbb{R}$로 고르게 수렴하고, 그 함수가 $\operatorname{grn}_c$이다. 위 부등식에서 $n$을 고정하고 $m$을 크게 하면 $|\operatorname{grn}_c(z) - g_n(z)| \le 2^{-n}A$를 얻는다.

$z$에서의 값이 $\max\{1, |f^n(z)|\}$인 함수는 연속이고 $\ln$은 연속이므로 $g_n$은 연속이다. [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]의 (2)에 의해 $\operatorname{grn}_c$는 연속이다. 모든 $g_n$의 값이 $0$ 이상이므로 극한도 $0$ 이상이다.

**2의 증명.** $f^n(f(z)) = f^{n+1}(z)$이므로 $g_n(f(z)) = 2g_{n+1}(z)$이다. $n$을 크게 하면 된다.

**3의 증명.** $z \in \mathrm{K}_c$이면 모든 $n$에서 $|f^n(z)| \le M$인 실수 $M \ge 1$이 있고 $0 \le g_n(z) \le 2^{-n}\ln M$이므로 $\operatorname{grn}_c(z) = 0$이다. $z \notin \mathrm{K}_c$라 하자. 채워진 (2)의 (iv)에 의해 $|f^m(z)| > \exp(A)$인 $m$이 있다. $w = f^m(z)$로 두면 $\ln^{+}|w| > A$이고, $n = 0$일 때의 (1)에 의해 $\operatorname{grn}_c(w) \ge \ln^{+}|w| - A > 0$이다. (2)를 $m$번 쓰면 $\operatorname{grn}_c(w) = 2^m \operatorname{grn}_c(z)$이므로 $\operatorname{grn}_c(z) > 0$이다.

**4의 증명.** [[julia-set|줄리아 집합]]의 (3)에 의해 자연수 $N_1$이 있어 $n \ge N_1$인 모든 자연수 $n$과 $L$의 모든 $z$에서 $|f^n(z)| > 2B + 1$이다. 이런 $n$, $z$와 $|w| \le B$인 $w$를 잡고 $u = f^n(z)$로 두자. $|w| \le B < |u|/2$이므로 삼각부등식에 의해
$$
\begin{aligned}
\tfrac12 |u| &\le |u| - |w| \\
&\le |u - w| \\
&\le |u| + |w| \le 2|u|
\end{aligned}
$$
이다. 특히 $u \ne w$이고 $\bigl|\ln|u - w| - \ln|u|\bigr| \le \ln 2$이다. $|u| > 1$이므로 $\ln|u| = \ln^{+}|u|$이다. 양쪽을 $2^n$으로 나누고 (1)을 쓰면
$$
\begin{aligned}
&\bigl|\, 2^{-n}\ln|f^n(z) - w| - \operatorname{grn}_c(z) \,\bigr| \\
&\quad \le 2^{-n}(\ln 2 + A)
\end{aligned}
$$
이다. 오른쪽은 $z$, $w$와 상관없고 $0$으로 수렴하므로, $N \ge N_1$을 $n \ge N$이면 오른쪽이 $\varepsilon$보다 작도록 잡으면 된다.

**5의 증명.** 첫 문장은 $n = 0$일 때의 (1)이다. $\operatorname{grn}_c$가 연속이므로 $\{\operatorname{grn}_c < t\}$는 열린집합이고, (3)에 의해 $\mathrm{K}_c$를 포함한다. 이 집합의 점 $z$에서 $\ln^{+}|z| < t + A$이므로 $|z| < \exp(t + A)$이고, 이 집합은 유계이다.
:::

## 예시와 반례

:::example[$c = 0$과 $c = -2$에서의 값]
$c = 0$이면 $|f_0^n(z)| = |z|^{2^n}$이므로 $2^{-n}\ln^{+}|f_0^n(z)|$는 모든 $n$에서 $\ln^{+}|z|$입니다. 따라서 $\operatorname{grn}_0(z) = \ln^{+}|z|$입니다. $A_0 = 0$이므로 (1)의 부등식이 말하는 그대로입니다.

$c = -2$라 하고 $|w| \ge 1$인 복소수 $w$로 $z = w + w^{-1}$이라 씁시다. $f_{-2}^n(z) = w^{2^n} + w^{-2^n}$입니다. $|w| > 1$이면 (1)의 수렴에서 $w^{-2^n}$은 영향을 주지 않으므로 $\operatorname{grn}_{-2}(z) = \ln|w|$입니다. $|w| = 1$이면 $|f_{-2}^n(z)| \le 2$이므로 값은 $0$입니다. 예를 들어 $z = \frac52 = 2 + \frac12$에서 $\operatorname{grn}_{-2}(\frac52) = \ln 2$입니다.
:::

:::example[(2)로 다른 점의 값 구하기]
$f_{-2}(\frac52) = \frac{25}{4} - 2 = \frac{17}{4}$이므로 (2)에 의해 $\operatorname{grn}_{-2}(\frac{17}4) = 2\ln 2 = \ln 4$입니다. $\frac{17}{4} = 4 + \frac14$이므로 앞의 식으로 구한 값과 같습니다. $\ln \frac{17}4$는 약 $1.447$이고 $\ln 4$는 약 $1.386$이어서, 둘의 차이는 (5)의 $A_{-2} = \ln 3$보다 작습니다.
:::

:::counterexample[(4)에서 $L$이 $\mathrm{K}_c$와 만나는 경우]
$c = 0$이고 $L = \{0\}$이라 합시다. $f_0^n(0) = 0$이므로 $w = 0$이면 $f_0^n(z) \ne w$부터 성립하지 않습니다. $0$을 뺀 $w$만 보아도 $w$ 전체에 통하는 $N$은 없습니다. $w = \exp(-2^n)$은 $|w| \le 1$이지만 $2^{-n}\ln|f_0^n(0) - w| = -1$이고, 이 값은 $\operatorname{grn}_0(0) = 0$에 가까워지지 않습니다.
:::

## 확인 질문

:::check[$-z$에서의 값]
$\operatorname{grn}_c(-z)$와 $\operatorname{grn}_c(z)$를 비교해 보세요.

---

같습니다. $f_c(-z) = f_c(z)$이므로 (2)에 의해 $2\operatorname{grn}_c(-z) = \operatorname{grn}_c(f_c(-z)) = \operatorname{grn}_c(f_c(z)) = 2\operatorname{grn}_c(z)$입니다.
:::

:::check[$2^n$ 대신 $3^n$으로 나누면?]
정의에서 $2^{-n}$을 $3^{-n}$으로 바꾸면 어떤 함수를 얻을까요?

---

모든 점에서 $0$인 함수를 얻습니다. $3^{-n}\ln^{+}|f_c^n(z)|$는 $(2/3)^n$과 $2^{-n}\ln^{+}|f_c^n(z)|$의 곱이고, 뒤의 것은 수렴하므로 유계입니다. $2$는 $f_c$의 차수이고, 로그의 크기가 한 번에 거의 두 배가 되므로 $2^n$으로 나누어야 $\mathrm{K}_c$의 안과 밖을 가르는 값이 남습니다.
:::
