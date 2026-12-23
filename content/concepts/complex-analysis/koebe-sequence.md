---
title: 제곱근 반복의 열
title_en: The Sequence of Repeated Square Root Steps
aliases: [제곱근 걸음의 반복, 제곱근 반복의 수렴, iterated square root steps]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "제곱근 성질을 갖는 영역에서 단위 원판으로 가는 단사 정칙함수에서 시작해 제곱근 걸음을 되풀이한 열을 재귀로 정한다. 미분계수는 줄지 않고 유계이며, 빠진 점의 반지름은 1 로 가고, 함수열은 부분수열을 뽑지 않아도 그대로 정칙함수로 국소적으로 고르게 수렴한다."
requires: [koebe-square-root-step, bounded-injective-function-from-square-roots, uniform-bound-for-maps-into-the-disk, self-maps-close-to-the-identity, biholomorphic-function, recursion-theorem, monotone-convergence-theorem, tail-of-a-sequence, limit-of-sum-and-product, limits-preserve-inequalities, squeeze-lemma, sequence, limit-of-sequence, uniformly-cauchy-sequence-of-maps, convergence-of-complex-sequences, locally-uniform-convergence, weierstrass-convergence-theorem, zero-derivative-on-a-region, complex-derivative, complex-derivative-rules, complex-plane-as-metric-space, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "6.3절 Riemann mapping theorem, 6.3.1 소절 The theorem, Theorem 6.3.1 앞의 문단 (p.156)과 증명의 셋째·넷째 문단 (p.157–158)"
    checked: original
    note: "출처는 원판으로 가는 단사 정칙함수 가운데 |f′(p)| 가 상한으로 가는 열을 잡고, 몽텔 정리로 수렴하는 부분수열을 뽑아 |f′(p)| 가 가장 큰 함수를 얻은 뒤, 그 함수가 전사가 아니면 제곱근으로 미분계수를 더 키울 수 있다는 것으로 전사임을 보인다. 이 항목은 열도 부분수열도 고르지 않는다. 출처가 한 번 쓰는 제곱근 걸음을 처음부터 되풀이해 열을 정하고, 그 열이 수렴한다는 것을 미분계수의 비로 직접 어림한다. (1)–(5)의 진술과 증명은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 정칙함수와 미분계수는 [[complex-derivative|복소 미분]], 단위 원판 $\mathbb{D}$는 [[biholomorphic-function|쌍정칙 함수]]의 것이다. 제곱근 성질은 [[bounded-injective-function-from-square-roots|제곱근으로 얻는 유계 단사 정칙함수]], $\rho(f)$와 $\operatorname{step}(f)$는 [[koebe-square-root-step|빠진 점의 제곱근으로 넓히기]]의 것이다. 재귀적으로 정의한 함수는 [[recursion-theorem|재귀 정리]], 국소적으로 고른 수렴은 [[locally-uniform-convergence|국소적으로 고른 수렴]]의 것이다. 수열과 극한은 [[sequence]]과 [[limit-of-sequence]], 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다.

$U$가 제곱근 성질을 갖는 영역이고 $p \in U$라 하자. 단사인 정칙함수 $f : U \to \mathbb{D}$로서 $f(p) = 0$이고 $f'(p)$가 양의 실수인 것 전체의 집합을 $X$라 하자. $X$의 원소 $f$에 대하여
$$
S(f) = \begin{cases} \operatorname{step}(f) & (f(U) \ne \mathbb{D}) \\ f & (f(U) = \mathbb{D}) \end{cases}
$$
로 두면 빠진 점의 제곱근으로 넓히기의 (2), (3)에 의해 $S : X \to X$는 함수이다. $f(U) = \mathbb{D}$이면 $\rho(f) = 1$로 정한다.

**제곱근 반복의 열.** $f_1 \in X$에 대하여, $f_1$에서 시작해 모든 자연수 $n$에서 $f_{n+1} = S(f_n)$으로 재귀적으로 정의한 $X$의 열 $(f_n)$을 $f_1$에서 시작하는 **제곱근 반복의 열**이라 한다. $c_n = f_n'(p)$, $\rho_n = \rho(f_n)$으로 쓴다.

$f_1 \in X$이고 $(f_n)$이 $f_1$에서 시작하는 제곱근 반복의 열이라 하자. 다음이 성립한다.

1. (미분계수) 모든 자연수 $n$에서
   $$
   0 < c_n \le c_{n+1} = \frac{1 + \rho_n}{2\sqrt{\rho_n}}\,c_n
   $$
   이다. $R$이 $B(p, R) \subseteq U$인 양의 실수이면 모든 $n$에서 $c_n \le 1/R$이다. 따라서 $(c_n)$은 양의 실수 $c$로 수렴하고 모든 $n$에서 $c_n \le c$이다. $f_1(U) = \mathbb{D}$이면 모든 $n$에서 $f_n = f_1$이고, $f_1(U) \ne \mathbb{D}$이면 모든 $n$에서 $f_n(U) \ne \mathbb{D}$이고 $c_n < c_{n+1}$이다.
2. (**빠진 점의 반지름은 $1$로 간다**) 모든 $n$에서 $0 < \rho_n \le 1$이고 $B(0, \rho_n) \subseteq f_n(U)$이며 $\lim_{n \to \infty} \rho_n = 1$이다.
3. (앞의 함수와 뒤의 함수) $n \le m$인 자연수 $n$, $m$에 대하여, 정칙함수 $\Psi : \mathbb{D} \to \mathbb{D}$로서 $f_n = \Psi \circ f_m$이고 $\Psi(0) = 0$이며 $\Psi'(0) = c_n/c_m$인 것이 있다. 따라서 $U$의 모든 $z$에서
   $$
   |f_n(z) - f_m(z)| \le \frac{2(1 - c_n/c_m)}{1 - |f_m(z)|}
   $$
   이다.
4. (**수렴**) $(f_n)$은 정칙함수 $f : U \to \mathbb{C}$로 국소적으로 고르게 수렴한다. $f$의 모든 값은 $\mathbb{D}$에 속하고, $f(p) = 0$이며 $f'(p) = c$이다.
5. (극한과의 차) (4)의 $f$에 대하여, 모든 $n$과 $U$의 모든 $z$에서
   $$
   |f_n(z) - f(z)| \le \frac{2(1 - c_n/c)}{1 - |f(z)|}
   $$
   이다.

글자 $c_n$, $\rho_n$은 이 강의의 리만 사상 정리 단원에서 제곱근 반복의 열에 대해 이 뜻으로 쓴다.
:::

:::english
Let $U$ be a region with the square root property and let $p \in U$. Let $X$ be the set of all injective holomorphic functions $f : U \to \mathbb{D}$ such that $f(p) = 0$ and $f'(p)$ is a positive real number. For an element $f$ of $X$ put
$$
S(f) = \begin{cases} \operatorname{step}(f) & (f(U) \ne \mathbb{D}) \\ f & (f(U) = \mathbb{D}). \end{cases}
$$
By (2) and (3) of the theorem on the square root step, $S : X \to X$ is a function. If $f(U) = \mathbb{D}$ we put $\rho(f) = 1$.

**Sequence of repeated square root steps.** For $f_1 \in X$, the sequence $(f_n)$ in $X$ that starts with $f_1$ and is defined recursively by $f_{n+1} = S(f_n)$ for all natural numbers $n$ is called the **sequence of repeated square root steps** starting at $f_1$. We write $c_n = f_n'(p)$ and $\rho_n = \rho(f_n)$.

Let $f_1 \in X$ and let $(f_n)$ be the sequence of repeated square root steps starting at $f_1$. The following hold.

1. (Derivatives) For all natural numbers $n$
   $$
   0 < c_n \le c_{n+1} = \frac{1 + \rho_n}{2\sqrt{\rho_n}}\,c_n.
   $$
   If $R$ is a positive real number with $B(p, R) \subseteq U$, then $c_n \le 1/R$ for all $n$. Hence $(c_n)$ converges to a positive real number $c$, and $c_n \le c$ for all $n$. If $f_1(U) = \mathbb{D}$, then $f_n = f_1$ for all $n$, and if $f_1(U) \ne \mathbb{D}$, then $f_n(U) \ne \mathbb{D}$ and $c_n < c_{n+1}$ for all $n$.
2. (**The radius of the omitted points tends to $1$**) For all $n$ we have $0 < \rho_n \le 1$ and $B(0, \rho_n) \subseteq f_n(U)$, and $\lim_{n \to \infty} \rho_n = 1$.
3. (Earlier and later functions) For natural numbers $n$, $m$ with $n \le m$ there is a holomorphic function $\Psi : \mathbb{D} \to \mathbb{D}$ such that $f_n = \Psi \circ f_m$, $\Psi(0) = 0$ and $\Psi'(0) = c_n/c_m$. Hence for all $z$ in $U$
   $$
   |f_n(z) - f_m(z)| \le \frac{2(1 - c_n/c_m)}{1 - |f_m(z)|}.
   $$
4. (**Convergence**) $(f_n)$ converges locally uniformly to a holomorphic function $f : U \to \mathbb{C}$. All values of $f$ lie in $\mathbb{D}$, $f(p) = 0$ and $f'(p) = c$.
5. (Distance to the limit) For the $f$ of (4), for all $n$ and all $z$ in $U$
   $$
   |f_n(z) - f(z)| \le \frac{2(1 - c_n/c)}{1 - |f(z)|}.
   $$

The letters $c_n$ and $\rho_n$ are used with this meaning for the sequence of repeated square root steps in the unit on the Riemann mapping theorem of this course.
:::

## 직관

원판을 다 채우지 못한 함수를 한 번 고쳐도 원판은 여전히 다 차지 않습니다. 그러면 고치기를 끝없이 되풀이하면 어떻게 될까요?

미분계수 $c_n$에 답이 있습니다. 한 번 고칠 때마다 $c_n$은 커지는데, $U$가 $p$ 둘레에 원판 하나를 품으므로 $1/R$보다 커질 수는 없습니다. 끝없이 커지면서 넘지 못할 선이 있는 수열은 수렴하고, 그러면 한 번에 커지는 비는 $1$로 가야 합니다. 그 비는 $\rho_n$으로 정해졌으므로 $\rho_n$도 $1$로 가야 합니다. 빠진 점이 모두 가장자리로 밀려나는 것입니다.

미분계수라는 수의 열이 수렴한다고 해서 함수의 열이 수렴한다고 할 수 있을까요? 보통은 그렇지 않습니다. 여기서는 앞의 함수가 뒤의 함수를 거쳐 정해진다는 것이 다릅니다. $f_n = \Psi \circ f_m$이고 $\Psi$는 원판을 자신 안으로 보내며 중심에서의 미분계수가 $c_n/c_m$입니다. 이 비가 $1$에 가까우면 [[self-maps-close-to-the-identity|항등함수에 가까운 자기사상]]에 의해 $\Psi$는 항등함수에 가깝고, 따라서 $f_n$과 $f_m$이 가깝습니다. 그래서 부분수열을 뽑지 않아도 열이 그대로 수렴합니다.

## 증명

증명에서 "넓히기의 (3)"은 빠진 점의 제곱근으로 넓히기의 (3)을 뜻한다. 다른 번호도 같다.

:::idea
$(c_n)$은 단조수렴정리로 수렴한다. 비 $c_{n+1}/c_n$이 $1$로 가므로 넓히기의 (6)의 어림에서 $\rho_n \to 1$을 얻는다. 넓히기의 (5)의 함수들을 합성해 (3)을 얻고, 이것과 원판으로 가는 함수들의 고른 어림으로 코시 조건을 보인다.
:::

:::hint
$c_n \le c_m \le c$이므로 $1 - c_n/c_m \le 1 - c_n/c$이다. 오른쪽은 $m$에 따르지 않는다.
:::

:::proof
**정의가 뜻을 갖는다.** $f \in X$이고 $f(U) \ne \mathbb{D}$이면 $\operatorname{step}(f)$는 넓히기의 (1), (2)에 의해 $f$만으로 하나로 정해지고 (3)에 의해 $X$의 원소이다. 따라서 $S : X \to X$는 재귀 정리의 (1)의 뜻으로 값이 정해진 함수이고, $(n, f)$에서의 값이 $S(f)$인 함수 $\mathbb{N} \times X \to X$와 $f_1 \in X$에 재귀 정리를 쓰면 열 $(f_n)$이 하나로 정해진다.

**(1)** $f_n \in X$이므로 $c_n > 0$이다. $f_n(U) \ne \mathbb{D}$이면 넓히기의 (3)에 의해 등식이 성립하고 $c_n < c_{n+1}$이다. $f_n(U) = \mathbb{D}$이면 $\rho_n = 1$이고 $f_{n+1} = f_n$이므로 등식의 양변은 $c_n$이다. $B(p, R) \subseteq U$이면 [[uniform-bound-for-maps-into-the-disk|원판으로 가는 정칙함수들의 고른 어림]]의 (3)에 의해 $c_n \le 1/R$이다. $U$는 열린집합이므로 이런 $R$이 있고, $(c_n)$은 단조증가이고 위로 유계이다. [[monotone-convergence-theorem|단조수렴정리]]의 (1)에 의해 $(c_n)$은 어떤 실수 $c$로 수렴하고 모든 $n$에서 $c_n \le c$이다. $c \ge c_1 > 0$이다.

$f_1(U) = \mathbb{D}$이면 $S(f_1) = f_1$이므로 $n$에 대한 귀납으로 $f_n = f_1$이다. $f_1(U) \ne \mathbb{D}$이면 넓히기의 (4)에 의해 $\operatorname{step}(f)(U) \ne \mathbb{D}$이므로 $n$에 대한 귀납으로 모든 $n$에서 $f_n(U) \ne \mathbb{D}$이다.

**(2)** 처음 두 주장은 $f_n(U) \ne \mathbb{D}$이면 넓히기의 (1)이고, $f_n(U) = \mathbb{D}$이면 $\rho_n = 1$이어서 분명하다. (1)과 넓히기의 (6)에 의해 모든 $n$에서
$$
\begin{aligned}
0 \le (1 - \rho_n)^2 &\le 8\Bigl(\frac{1 + \rho_n}{2\sqrt{\rho_n}} - 1\Bigr) \\
&= 8\Bigl(\frac{c_{n+1}}{c_n} - 1\Bigr)
\end{aligned}
$$
이다. $(c_n)$이 $c \ne 0$으로 수렴하므로 [[tail-of-a-sequence]]의 (2)와 [[limit-of-sum-and-product|극한의 사칙연산]]의 (4), (5)에 의해 오른쪽은 $8(c/c - 1) = 0$으로 수렴한다. [[squeeze-lemma|조임 정리]]의 (1)에 의해 $(1 - \rho_n)^2$은 $0$으로 수렴한다. $\varepsilon > 0$이면 어떤 번호부터 $(1 - \rho_n)^2 < \varepsilon^2$이고, $0 \le 1 - \rho_n$이므로 $1 - \rho_n < \varepsilon$이다. 따라서 $\rho_n$은 $1$로 수렴한다.

**(3)** $n$을 고정하고 $m \ge n$에 대한 귀납으로 $\Psi$가 있음을 보인다. $m = n$이면 $\Psi$를 항등함수로 둔다. $m$에서 성립하고 $\Psi$가 그 함수라 하자. $f_m(U) = \mathbb{D}$이면 $f_{m+1} = f_m$, $c_{m+1} = c_m$이므로 같은 $\Psi$를 쓴다. $f_m(U) \ne \mathbb{D}$이면 넓히기의 (5)에 의해 $f_m = s \circ f_{m+1}$, $s(0) = 0$이고 $s'(0) = 2\sqrt{\rho_m}/(1 + \rho_m) = c_m/c_{m+1}$인 정칙함수 $s : \mathbb{D} \to \mathbb{D}$가 있다. $\Psi \circ s : \mathbb{D} \to \mathbb{D}$는 정칙함수이고 $f_n = (\Psi \circ s) \circ f_{m+1}$이며, $0$을 $0$으로 보내고, [[complex-derivative-rules|복소 미분의 법칙]]의 (5)에 의해 $0$에서의 미분계수가
$$
\Psi'(0)\,s'(0) = \frac{c_n}{c_m} \cdot \frac{c_m}{c_{m+1}} = \frac{c_n}{c_{m+1}}
$$
이다.

$c_n/c_m$은 양의 실수이므로 이 $\Psi$에 항등함수에 가까운 자기사상의 (2)를 쓸 수 있다. $w = f_m(z)$를 넣으면
$$
\begin{aligned}
|f_n(z) - f_m(z)| &= |\Psi(w) - w| \\
&\le \frac{2(1 - c_n/c_m)}{1 - |w|}
\end{aligned}
$$
이다.

**(4)** $a \in U$라 하자. 원판으로 가는 정칙함수들의 고른 어림의 (1)에 의해, $B(a, r) \subseteq U$인 $r > 0$과 $0 \le M < 1$인 $M$이 있어 모든 $m$과 $B(a, r)$의 모든 $z$에서 $|f_m(z)| \le M$이다. $n \le m$이면 (3)과 $c_m \le c$에 의해 $B(a, r)$의 모든 $z$에서
$$
|f_n(z) - f_m(z)| \le \frac{2(1 - c_n/c)}{1 - M}
$$
이다. 오른쪽은 $n$번째 항이 $0$으로 수렴하고 $m$과 $z$에 따르지 않는다. $\varepsilon > 0$이 주어지면 $N$ 이상인 모든 $n$에서 오른쪽이 $\varepsilon$보다 작은 $N$이 있고, $N$ 이상인 두 자연수는 작은 것을 $n$, 큰 것을 $m$으로 부르면 되므로, $(f_n)$은 $B(a, r)$ 위에서 고르게 코시이다. $\mathbb{C}$는 완비 거리공간이므로([[convergence-of-complex-sequences|복소수열의 수렴]]의 (5)) [[uniformly-cauchy-sequence-of-maps|고르게 코시인 사상의 열]]의 (3)에 의해 $(f_n)$은 $B(a, r)$ 위에서 점별 극한을 갖고 그것으로 고르게 수렴한다.

$a$는 $U$의 아무 점이므로 $U$의 모든 $z$에서 복소수열 $(f_n(z))$가 수렴한다. $f(z) = \lim_{n \to \infty} f_n(z)$로 함수 $f : U \to \mathbb{C}$를 정하면, 위의 $B(a, r)$ 위의 점별 극한은 $f$의 제한이다. 따라서 $(f_n)$은 $f$로 국소적으로 고르게 수렴한다. [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (1), (2)에 의해 $f$는 정칙함수이고 $f'(p) = \lim_{n \to \infty} f_n'(p) = c$이다. $f(p) = \lim_{n \to \infty} 0 = 0$이다.

$|f(a)| < 1$을 보이자. 모든 $m$에서 $|f_m(a)| \le M$이고, 역삼각부등식([[complex-triangle-inequality|복소수의 삼각부등식]]의 (4))에 의해 $\bigl||f(a)| - |f_m(a)|\bigr| \le |f(a) - f_m(a)|$이므로 실수열 $(|f_m(a)|)$는 $|f(a)|$로 수렴한다. [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $|f(a)| \le M < 1$이다.

**(5)** $n$과 $z$를 고정하자. $m \ge n$이면 (3)에 의해
$$
\begin{aligned}
&|f_n(z) - f_m(z)|\,(1 - |f_m(z)|) \\
&\quad \le 2(1 - c_n/c_m)
\end{aligned}
$$
이다. $m$을 크게 하면 $f_m(z) \to f(z)$, $c_m \to c$이므로, 극한의 사칙연산과 극한과 부등식의 (2)에 의해
$$
\begin{aligned}
&|f_n(z) - f(z)|\,(1 - |f(z)|) \\
&\quad \le 2(1 - c_n/c)
\end{aligned}
$$
이다. (4)에 의해 $1 - |f(z)| > 0$이므로 나누면 된다.
:::

## 예시와 반례

:::example[자른 원판에서의 첫 세 항]
$U = \mathbb{D} - \{\iota(t) : t \in \mathbb{R},\ -1 < t \le -1/4\}$, $p = 0$, $f_1(z) = z$라 합시다. [[koebe-square-root-step|빠진 점의 제곱근으로 넓히기]]의 예시에서 $\rho_1 = 1/4$, $\rho_2 = 1/2$입니다. 그러므로
$$
\begin{aligned}
c_1 &= 1, \qquad c_2 = \frac{5}{4}, \\
c_3 &= \frac{3/2}{2\sqrt{1/2}} \cdot \frac{5}{4} = \frac{15}{8\sqrt{2}}
\end{aligned}
$$
이고 $c_3$은 약 $1.326$입니다. $B(0, 1/4) \subseteq U$이므로 (1)은 모든 $c_n$이 $4$ 이하라고 말합니다.
:::

:::example[이미 원판을 채운 함수]
$U = \mathbb{D}$, $p = 0$이고 $f_1(z) = z$이면 $f_1(U) = \mathbb{D}$이므로 모든 $f_n$이 $f_1$입니다. $c_n = 1$, $\rho_n = 1$이고 (3)의 $\Psi$는 항등함수이며 (5)의 양변은 $0$입니다. $f_1(z) = z/2$에서 시작하면 $\rho_1 = 1/2$이고 (1)에 의해 어느 항도 원판을 다 채우지 못하지만, 미분계수는 $1/2$에서 시작해 계속 커집니다.
:::

:::counterexample[미분계수만 수렴하는 함수열]
$h_n(z) = \frac{1}{2}\bigl(z^2 + (-1)^n z^3\bigr)$은 $\mathbb{D}$를 $\mathbb{D}$로 보내고 $0$에서의 미분계수가 모두 $0$입니다. 그러나 $z = 1/2$에서의 값은 $1/16$과 $3/16$을 번갈아 가집니다. 미분계수의 열이 수렴한다는 것만으로는 함수열이 수렴하지 않습니다. (4)의 증명은 (3)의 $\Psi$에 기댑니다.
:::

## 확인 질문

:::check[$c_n/c = 0.99$이고 $|f(z)| \le 1/2$이면 $|f_n(z) - f(z)|$는 얼마 이하입니까?]
(5)에 의해 $2 \cdot 0.01/(1/2) = 0.04$ 이하입니다. $|f(z)|$가 $1$에 가까운 점에서는 같은 $n$에서도 어림이 나빠집니다.
:::

:::check[이 열을 정하는 데 고르는 일이 있습니까?]
첫 항 $f_1$을 정하고 나면 없습니다. 다음 항은 $f_n$의 빠진 점 가운데 규칙으로 정한 하나와, 부호를 어느 쪽으로 잡아도 결과가 같은 제곱근으로 정해집니다. 그래서 다음 항이 앞 항의 함수이고, 재귀 정리를 쓸 수 있습니다.
:::
