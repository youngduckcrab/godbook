---
title: 줄리아 집합에서 역상의 조밀성
title_en: Density of Preimages in the Julia Set
aliases: [역상의 조밀성, 줄리아 집합의 역상 전체는 조밀하다, 줄리아 집합에는 고립점이 없다, density of iterated preimages, Julia set has no isolated points]
kind: theorem
field: dynamical-systems
msc: ["37F10", "30D05"]
level: undergrad
summary: "z²+c 의 줄리아 집합의 어느 점에서 시작해도, 되풀이해 그 점으로 옮겨지는 점 전체가 줄리아 집합에서 조밀함을 증명한다. 정칙함수의 2ⁿ 제곱근과 몽텔 정리를 쓴다. 여기서 줄리아 집합에 고립점이 없다는 것과, 궤도가 조밀한 점이 조밀하게 있다는 것을 얻는다."
requires: [filled-julia-set, julia-set, complex-number, modulus-of-complex-number, complex-plane-as-metric-space, complex-derivative, dense-subset, cluster-point-in-a-space, finite-set, iterates-of-a-map, topological-transitivity, escape-rate-function, maximum-modulus-principle, simply-connected-regions-examples, holomorphic-logarithm-and-roots, weierstrass-convergence-theorem, identity-theorem, montel-theorem, hurwitz-theorem, periodic-point-of-a-map, compact-metric-space-is-complete, separable-normed-space, cantor-complete-metric-space, transitivity-implies-dense-orbit, mathematical-induction, complex-triangle-inequality, real-power, exponential-function, natural-logarithm, laws-of-logarithm, roots-of-unity, locally-bounded-family, locally-uniform-convergence, geometric-sequence-limit, complex-derivative-rules]
proof: full
sources:
  - ref: milnor-one-complex-variable
    loc: "§3, 3.6 Lemma, 3.7 Lemma (PDF p.20, 절 안의 쪽 3-5); 3.9 Theorem, 3.10 Corollary, 3.11 Corollary, Problem 3-3 (PDF p.21, 절 안의 쪽 3-6)"
    checked: original
    note: "출처는 차수가 2 이상인 유리함수의 줄리아 집합에서, 줄리아 집합의 점의 거듭된 역상 전체가 조밀하다는 것(3.9), 고립점이 없다는 것(3.10), 궤도가 조밀한 점이 많다는 것(3.11)을 보인다. 이 항목은 z²+c 인 경우이다. 출처의 3.9 는 세 값을 빠뜨리는 정칙함수의 족이 정규족이라는 몽텔의 정리에 기댄다. 이 항목은 그 정리를 쓰지 않고, (1)을 2ⁿ 제곱근과 국소 유계인 함수족의 몽텔 정리로 이 사이트의 도구로 증명한다. 출처의 3.10 은 줄리아 집합이 무한집합임을 먼저 보이고, 고립점이 아닌 점 하나의 역상 전체가 조밀하다는 것을 쓴다. (3)의 증명은 거꾸로 고립점의 궤도가 줄리아 집합 전체가 된다는 것에서 모순을 얻고, 무한집합이라는 것은 그 뒤에 얻는다. (5)는 3.11 과 같은 결론이다. (4)는 줄리아 집합의 점의 작은 근방의 상을 모두 합치면 줄리아 집합을 포함한다는 3.7 에서도 나온다. 반례 '$z_0$이 줄리아 집합의 점이 아닌 경우'의 0 은 출처가 3.6 과 Problem 3-3 에서 grand orbit finite 라 부르는 점이다."
  - ref: fornaess-complex-dynamics
    loc: "1장, EXCEPTIONAL SET 과 Lemma 1.14 (pp.6–7), Theorem 1.15 와 1.16 (p.7), Theorem 1.22 (p.8)"
    checked: original
    note: "출처는 다항함수에 대하여 역상의 조밀성과 고립점이 없다는 것을 증명한다. 역상의 조밀성에는 값을 빠뜨리는 정칙함수의 족에 대한 몽텔의 정리를 쓴다. 증명의 길이 이 항목과 다르다. 출처는 z² 처럼 0 의 역상이 0 뿐인 경우를 Lemma 1.14 에서 따로 다룬다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
함수 $f_c(z) = z^2 + c$와 채워진 줄리아 집합 $\mathrm{K}_c$는 [[filled-julia-set|z²+c 의 채워진 줄리아 집합]], 줄리아 집합 $\mathrm{J}_c$는 [[julia-set|줄리아 집합]]의 것이다. 복소수는 [[complex-number]], 절댓값은 [[modulus-of-complex-number]], $\mathbb{C}$의 거리와 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. 조밀하다는 것은 [[dense-subset|조밀한 부분집합]], 고립점은 [[cluster-point-in-a-space|집적점]], 무한집합은 [[finite-set|유한집합]]의 것이다. 반복 $f^n$과 궤도는 [[iterates-of-a-map|함수의 반복과 궤도]], 추이적이라는 것은 [[topological-transitivity|위상적으로 추이적인 함수]]의 것이다. $\mathrm{J}_c$에는 $\mathbb{C}$의 부분공간 거리를 준다.

아래에서 $c$는 복소수이다. [[julia-set|줄리아 집합]]의 (1)에 의해 $f_c(\mathrm{J}_c) = \mathrm{J}_c$이므로 $f_c$를 $\mathrm{J}_c$로 제한한 함수 $f_c|_{\mathrm{J}_c} : \mathrm{J}_c \to \mathrm{J}_c$가 있다.

1. (만나지 않는 함수) $\zeta \in \mathrm{J}_c$이고 $r$이 양의 실수이며, $D = B(\zeta, r)$ 위의 정칙함수 $b : D \to \mathbb{C}$가 유계라 하자. 모든 자연수 $n$과 $D$의 모든 $z$에서 $f_c^n(z) \ne b(z)$이면, 점 $w \in \mathrm{K}_c \cap D$와 $0 < q < 1$인 실수 $q$, 자연수 $N$이 있어 $n \ge N$인 모든 자연수 $n$에서
   $$
   0 < |f_c^n(w) - b(w)| < q^{2^n}
   $$
   이다. 이때 $f_c(b(w)) = b(w)$이다.
2. (**역상의 조밀성**) $z_0 \in \mathrm{J}_c$이면 집합
   $$
   \begin{aligned}
   \{z \in \mathbb{C} : {}&f_c^n(z) = z_0 \text{인} \\
   &\text{정수 } n \ge 0 \text{이 있다}\}
   \end{aligned}
   $$
   은 $\mathrm{J}_c$의 부분집합이고 $\mathrm{J}_c$에서 조밀하다.
3. (**고립점이 없다**) $\mathrm{J}_c$에는 고립점이 없다. 따라서 $\mathrm{J}_c$는 무한집합이다.
4. (추이성) $f_c|_{\mathrm{J}_c}$는 추이적이다.
5. (조밀한 궤도) 궤도가 $\mathrm{J}_c$에서 조밀한 점 $z \in \mathrm{J}_c$ 전체의 집합은 $\mathrm{J}_c$에서 조밀하다. 특히 그런 점이 있다.
:::

:::english
The function $f_c(z) = z^2 + c$ and the filled Julia set $\mathrm{K}_c$ are those of the entry on the filled Julia set of $z^2 + c$, and the Julia set $\mathrm{J}_c$ is that of the entry on the Julia set. Complex numbers, moduli, the metric of $\mathbb{C}$ and open balls $B(a, r)$, and holomorphic functions are those of the entries on complex numbers, the modulus, the metric of the complex plane, and the complex derivative. Density is that of the entry on dense subsets, isolated points are those of the entry on cluster points, and infinite sets those of the entry on finite sets. Iterates $f^n$ and orbits are those of the entry on iterates and orbits of a map, and transitivity is that of the entry on topologically transitive maps. The set $\mathrm{J}_c$ carries the subspace metric from $\mathbb{C}$.

Below, $c$ is a complex number. By (1) of the entry on the Julia set, $f_c(\mathrm{J}_c) = \mathrm{J}_c$, so there is the restriction $f_c|_{\mathrm{J}_c} : \mathrm{J}_c \to \mathrm{J}_c$ of $f_c$ to $\mathrm{J}_c$.

1. (A function never met) Let $\zeta \in \mathrm{J}_c$, let $r$ be a positive real number, and let $b : D \to \mathbb{C}$ be a bounded holomorphic function on $D = B(\zeta, r)$. If $f_c^n(z) \ne b(z)$ for every natural number $n$ and every $z$ in $D$, then there are a point $w \in \mathrm{K}_c \cap D$, a real number $q$ with $0 < q < 1$ and a natural number $N$ such that
   $$
   0 < |f_c^n(w) - b(w)| < q^{2^n}
   $$
   for every natural number $n \ge N$. In this case $f_c(b(w)) = b(w)$.
2. (**Density of preimages**) If $z_0 \in \mathrm{J}_c$, then the set
   $$
   \begin{aligned}
   \{z \in \mathbb{C} : {}&f_c^n(z) = z_0 \text{ for some} \\
   &\text{integer } n \ge 0\}
   \end{aligned}
   $$
   is a subset of $\mathrm{J}_c$ and is dense in $\mathrm{J}_c$.
3. (**No isolated points**) $\mathrm{J}_c$ has no isolated points. Hence $\mathrm{J}_c$ is an infinite set.
4. (Transitivity) $f_c|_{\mathrm{J}_c}$ is transitive.
5. (Dense orbits) The set of all points $z \in \mathrm{J}_c$ whose orbit is dense in $\mathrm{J}_c$ is dense in $\mathrm{J}_c$. In particular, such a point exists.
:::

## 직관

줄리아 집합의 점 $\zeta$를 둘러싼 원판 $D$에는 유계로 남는 점과 멀어지는 점이 함께 있습니다. $D$를 $f_c^n$으로 옮기면 한쪽은 $B(0, \rho)$ 안에 머무는데 다른 쪽은 아주 멀리 가므로, $D$의 상은 엄청나게 늘어나고 많은 점을 덮습니다. (2)는 $\mathrm{J}_c$의 점 $z_0$을 미리 하나 정해 두면 그 상들 가운데 $z_0$을 덮는 것이 있다는 말입니다.

증명은 $D$의 상이 $z_0$을 끝내 피한다고 가정하고 모순을 찾습니다. 피한다면 $f_c^n - z_0$은 $D$에서 $0$이 되지 않으므로 $2^n$제곱근을 취할 수 있습니다. $f_c^n$의 크기는 많아야 어떤 수의 $2^n$제곱이므로, $2^n$제곱근을 취한 함수들은 크기가 한 상수로 눌리고 몽텔 정리로 극한 $F$를 얻습니다.

극한의 크기는 [[escape-rate-function|탈출 속도 함수]]가 알려 줍니다. $\mathrm{K}_c$ 밖에서 $|F| = \exp(\operatorname{grn}_c)$는 $1$보다 크고, $\mathrm{K}_c$에서 $|F|$는 $1$ 이하입니다. $\mathrm{K}_c$에서 줄곧 $1$이라면 $\zeta$에서 $|F|$가 가장 작아져 최대 절댓값 원리에 어긋납니다. 그래서 $|F|$가 $1$보다 작은 점 $w$가 $\mathrm{K}_c$에 있고, 거기서 $f_c^n(w)$는 $z_0$에 $q^{2^n}$의 빠르기로 다가갑니다.

이 빠르기는 너무 빠릅니다. 이때 $z_0$은 $f_c$의 고정점이고, $z_0 \ne 0$이면 $f_c$는 $z_0$ 둘레의 거리를 한 번에 일정한 비율보다 더 줄이지 못하므로, 거리는 기껏해야 등비수열로 줄어듭니다. $z_0 = 0$이면 미분계수가 $0$이라 이 논법이 통하지 않지만, 그때는 $c = 0$이고 $0$은 단위원 $\mathrm{J}_0$의 점이 아닙니다.

## 증명

:::idea
원판 $D$에서 $f_c^n$이 $b$를 만나지 않는다고 하고 $f_c^n - b$의 정칙 $2^n$제곱근을 취한다. 몽텔 정리로 얻은 극한의 절댓값은 $\mathrm{K}_c$ 밖에서 $1$보다 크고, 최대 절댓값 원리에 의해 $\mathrm{K}_c \cap D$의 어떤 점에서 $1$보다 작다. 그 점의 궤도는 $b$의 값으로 지나치게 빨리 다가간다.
:::

:::hint
$2^n$제곱근은 여럿입니다. $\mathrm{K}_c$ 밖의 점 $p \in D$ 하나를 정해 두고, $p$에서의 값이 양수가 되도록 상수를 곱해 하나로 정해 보세요.
:::

:::hint
부분수열마다 극한이 다를 수 있습니다. $p$ 둘레의 작은 원판에서 두 극한의 절댓값이 같고 $p$에서 값이 같다면 두 극한은 어떻게 됩니까?
:::

:::proof
$f_c$를 $f$로 쓰고, $\rho$를 $2 < \rho$이고 $|c| < \rho$인 실수라 한다. "채워진 (n)", "줄리아 (n)", "속도 (n)"은 차례로 [[filled-julia-set|z²+c 의 채워진 줄리아 집합]], [[julia-set|줄리아 집합]], [[escape-rate-function|탈출 속도 함수]]의 번호이고, "최대 (n)"은 [[maximum-modulus-principle|최대 절댓값 원리]]의 번호이다.

**1의 증명.** $D$의 모든 $z$에서 $|b(z)| \le B$인 실수 $B \ge 0$을 잡는다. $\zeta \in \mathrm{J}_c \subseteq \mathrm{K}_c$이고, 줄리아 (2)의 (i)에 의해 $D$에는 $\mathrm{K}_c$에 들지 않는 점이 있다. 그런 점 $p \in D - \mathrm{K}_c$를 하나 정해 둔다. 자연수 $n$에 대하여 $h_n(z) = f^n(z) - b(z)$로 두면 $h_n : D \to \mathbb{C}$는 정칙함수이고 가정에 의해 영점이 없다.

(가) *$2^n$제곱근.* $D$는 단일연결 영역이다([[simply-connected-regions-examples|단일연결 영역의 예]]의 (1)). $z$에서의 값이 $\dfrac{|h_n(p)|}{h_n(p)}\,h_n(z)$인 함수는 $D$에서 영점이 없는 정칙함수이고 $p$에서의 값이 양수 $|h_n(p)|$이다. [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 (5)에 의해 이 함수의 정칙 $2^n$제곱근 $G$가 있다. $s = |h_n(p)|^{1/2^n}$([[real-power|양수의 실수 거듭제곱]]의 (3))으로 두면 $G(p)^{2^n} = s^{2^n}$이므로 $u = s / G(p)$는 1의 $2^n$제곱근이고 $uG$는 $p$에서의 값이 양수 $s$인 정칙 $2^n$제곱근이다. 같은 항목의 (4)의 (ii)에 의해 정칙 $2^n$제곱근은 $uG$에 1의 $2^n$제곱근을 곱한 것뿐이므로, $p$에서의 값이 양수인 것은 하나뿐이다. 이것을 $G_n$이라 한다. $D$의 모든 $z$에서
$$
|G_n(z)|^{2^n} = |h_n(z)|
$$
이고 $G_n$에는 영점이 없다.

(나) *$(G_n)$은 유계이다.* $a = 1 + |c|$로 두면 $\max\{1, |f(z)|\} \le a \max\{1, |z|\}^2$이다. $|z^2 + c| \le |z|^2 + |c|$이기 때문이다. 양쪽에 $a$를 곱하고 귀납법을 쓰면 모든 $n$에서
$$
\begin{aligned}
&a \max\{1, |f^n(z)|\} \\
&\quad \le \bigl(a \max\{1, |z|\}\bigr)^{2^n}
\end{aligned}
$$
이다. $C = a \max\{1, |\zeta| + r\} \ge 1$로 두면 $D$에서 $|f^n(z)| \le C^{2^n}$이다. $C \ge 1$이고 $B \ge 0$이므로 $|h_n(z)| \le C^{2^n} + B \le (C + B)^{2^n}$이고, $D$에서 $|G_n(z)| \le C + B$이다.

(다) *부분수열의 극한.* $(G_n)$의 부분수열이 함수 $F : D \to \mathbb{C}$로 국소적으로 고르게 수렴한다고 하자. $F$는 정칙함수이다([[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (1)). $z \in D - \mathrm{K}_c$이면 속도 (4)를 $L = \{z\}$와 $w = b(z)$에 써서 $2^{-n}\ln|h_n(z)|$가 $\operatorname{grn}_c(z)$로 수렴한다. $|G_n(z)| = \exp(2^{-n}\ln|h_n(z)|)$이므로
$$
|F(z)| = \exp(\operatorname{grn}_c(z))
$$
이다. 특히 속도 (3)에 의해 $D - \mathrm{K}_c$에서 $|F| > 1$이다. 또 $G_n(p)$는 양수이므로 $F(p) = \exp(\operatorname{grn}_c(p))$이다.

(라) *전체 열의 수렴.* $F$와 $\tilde F$가 모두 (다)와 같은 부분수열의 극한이라 하자. $D - \mathrm{K}_c$는 $p$를 원소로 갖는 열린집합이므로 $B(p, \delta) \subseteq D - \mathrm{K}_c$인 $\delta > 0$이 있다. (다)에 의해 $B(p, \delta)$에서 $\tilde F$에는 영점이 없고 정칙함수 $F / \tilde F$의 절댓값은 모두 $1$이다. 최대 (1)에 의해 $F / \tilde F$는 $B(p, \delta)$에서 상수이고, $p$에서의 값이 $1$이므로 $B(p, \delta)$에서 $F = \tilde F$이다. [[identity-theorem|일치 정리]]의 (3)에 의해 $D$에서 $F = \tilde F$이다.

(나)에 의해 $(G_n)$은 국소 유계이므로 [[montel-theorem|몽텔 정리]]의 (1)의 (i)에 의해 (다)와 같은 $F$가 있고, 방금 보인 것에 의해 하나뿐이다. 따라서 같은 정리의 (3)에 의해 $(G_n)$ 전체가 $F$로 국소적으로 고르게 수렴한다. $G_n$에는 영점이 없고 $F(p) \ne 0$이므로 [[hurwitz-theorem|정칙함수열의 후르비츠 정리]]의 (2)에 의해 $F$에는 영점이 없다.

(마) *$|F(w)| < 1$인 $w \in \mathrm{K}_c \cap D$가 있다.* 그렇지 않다고 하자. (다)와 합하면 $D$의 모든 $z$에서 $|F(z)| \ge 1$이다. 한편 채워진 (2)의 (ii)에 의해 $|h_n(\zeta)| \le \rho + B$이므로 $|G_n(\zeta)| \le \exp(2^{-n}\ln(\rho + B))$이고, $n$을 크게 하면 $|F(\zeta)| \le 1$이다. 그러므로 $D$의 모든 $z$에서 $|F(\zeta)| \le |F(z)|$이고, $F$에는 영점이 없으므로 최대 (3)에 의해 $F$는 상수함수이다. 그런데 $|F(\zeta)| \le 1 < |F(p)|$이므로 모순이다.

(바) *결론.* (마)의 $w$를 잡고 $q = \frac{1 + |F(w)|}{2}$로 두면 $|F(w)| < q$이고 $0 < q < 1$이다. (라)에 의해 $G_n(w)$는 $F(w)$로 수렴하므로 자연수 $N$이 있어 $n \ge N$이면 $|G_n(w)| < q$이다. 이때 $0 < |h_n(w)| = |G_n(w)|^{2^n} < q^{2^n}$이다. $q^{2^n} \le q^n$이므로 $f^n(w)$는 $b(w)$로 수렴하고, [[iterates-of-a-map|함수의 반복과 궤도]]의 (5)에 의해 $f(b(w)) = b(w)$이다.

**2의 증명.** 주어진 집합을 $P$라 하자. $f^n(z) = z_0 \in \mathrm{J}_c$이면 줄리아 (1)을 $n$번 써서 $z \in \mathrm{J}_c$이므로 $P \subseteq \mathrm{J}_c$이다. $P$가 $\mathrm{J}_c$에서 조밀하지 않다고 하자. 그러면 $\zeta \in \mathrm{J}_c$와 $r > 0$이 있어 $D = B(\zeta, r)$가 $P$와 만나지 않는다. $D$의 모든 $z$와 모든 자연수 $n$에서 $f^n(z) \ne z_0$이므로, 값이 $z_0$인 상수함수를 $b$로 하여 (1)을 쓸 수 있다. (1)의 $w$, $q$, $N$을 잡고 $e_n = f^n(w) - z_0$으로 두자. $n \ge N$이면 $0 < |e_n| < q^{2^n}$이고, $f(z_0) = z_0$이다.

*$z_0 = 0$인 경우.* $f(0) = 0$이므로 $c = 0$이다. 그런데 $\mathrm{J}_0$은 단위원이므로(줄리아 (4)) $0 \notin \mathrm{J}_0$이 되어 $z_0 \in \mathrm{J}_c$에 어긋난다.

*$z_0 \ne 0$인 경우.* $f(z_0) = z_0$이므로
$$
\begin{aligned}
e_{n+1} &= f^n(w)^2 - z_0^2 \\
&= e_n(e_n + 2z_0)
\end{aligned}
$$
이다. $(e_n)$은 $0$으로 수렴하므로 $m \ge N$인 $m$이 있어 $n \ge m$이면 $|e_n| \le |z_0|$이고, 이때 $|e_{n+1}| \ge |z_0|\,|e_n|$이다. 귀납법으로 $0$ 이상인 모든 정수 $k$에서
$$
|z_0|^k\, |e_m| \le |e_{m+k}| < q^{2^{m+k}} \le q^{2^k}
$$
이다. $\alpha = -\ln q > 0$, $\beta = |\ln|z_0||$, $\gamma = |\ln|e_m||$로 두고 로그를 취하면 $2^k \alpha < k\beta + \gamma$이다. $k \ge 4$이면 귀납법으로 $2^k \ge k^2$이므로 $k^2\alpha < k\beta + \gamma \le k(\beta + \gamma)$, 곧 $k\alpha < \beta + \gamma$이다. 이것은 큰 $k$에서 성립하지 않으므로 모순이다.

**3의 증명.** $z_0$이 $\mathrm{J}_c$의 고립점이라 하자. $B(z_0, r) \cap \mathrm{J}_c = \{z_0\}$인 $r > 0$이 있다. $z_1$을 $\mathrm{J}_c$의 아무 점이라 하면, (2)에 의해 $f^n(z) = z_1$인 $n \ge 0$이 있는 점 $z$ 전체의 집합은 $\mathrm{J}_c$에서 조밀하므로 $B(z_0, r) \cap \mathrm{J}_c$의 점, 곧 $z_0$을 원소로 갖는다. 따라서 $\mathrm{J}_c$는 $z_0$의 궤도이다.

$f(\mathrm{J}_c) = \mathrm{J}_c$이므로 $f(z_1) = z_0$인 $z_1 \in \mathrm{J}_c$가 있고, $z_1 = f^n(z_0)$인 $n \ge 0$이 있으므로 $f^{n+1}(z_0) = z_0$이다. 그러므로 $\mathrm{J}_c$는 $z_0$의 주기 궤도이다. 그 주기를 $k$라 하면 $\mathrm{J}_c$의 점은 $z_0, f(z_0), \dots, f^{k-1}(z_0)$이고 이들은 서로 다르며, $f$는 이들을 차례로 다음 점으로, 마지막 점을 $z_0$으로 옮긴다([[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 (2)). 따라서 $f$는 $\mathrm{J}_c$에서 단사이다.

$z \in \mathrm{J}_c$이면 $-z \in \mathrm{J}_c$이고(줄리아 (1)) $f(-z) = f(z)$이므로 $-z = z$, 곧 $z = 0$이다. $\mathrm{J}_c \ne \emptyset$이므로 $\mathrm{J}_c = \{0\}$이고, $f(0) = c \in \mathrm{J}_c$이므로 $c = 0$이다. 그러나 $0 \notin \mathrm{J}_0$이므로(줄리아 (4)) 모순이다.

$\mathrm{J}_c$는 공집합이 아니다. 유한집합이라면 한 점과 나머지 유한 개의 점 사이의 거리에 최솟값이 있으므로 모든 점이 고립점이다. 따라서 $\mathrm{J}_c$는 무한집합이다.

**4의 증명.** $V$를 $\mathrm{J}_c$의 공집합이 아닌 열린집합이라 하고 $z_0 \in V$를 잡는다. $f^n(z) = z_0$인 $n \ge 0$이 있는 점 $z$는 모두 $f^n(z) \in V$인 $n \ge 0$이 있는 점이고, 앞의 점 전체는 (2)에 의해 $\mathrm{J}_c$에서 조밀하다. 그러므로 뒤의 점 전체도 조밀하고, [[topological-transitivity|위상적으로 추이적인 함수]]의 (1)에 의해 $f|_{\mathrm{J}_c}$는 추이적이다. 제한한 함수의 반복이 $f^n$의 제한이라는 것은 [[iterates-of-a-map|함수의 반복과 궤도]]의 (2)이다.

**5의 증명.** $\mathrm{J}_c$는 공집합이 아닌 콤팩트 집합이므로 완비이다([[compact-metric-space-is-complete|콤팩트 거리공간은 완비이다]]의 (2)). $\mathbb{C}$는 가분이고 칸토어 완비이므로([[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (8)의 (i), [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 (7)) 그 닫힌집합 $\mathrm{J}_c$는 가분이다([[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (5)). (4)에 의해 $f|_{\mathrm{J}_c}$는 추이적인 연속함수이므로 [[transitivity-implies-dense-orbit|가분 완비 거리공간의 조밀한 궤도]]의 (1)에서 결론을 얻는다.
:::

## 예시와 반례

:::example[단위원에서 $1$의 역상]
$c = 0$이고 $z_0 = 1$이면 $f_0^n(z) = z^{2^n} = 1$인 점은 1의 $2^n$제곱근입니다. $n$번째 단계에서는 단위원을 $2^n$등분한 점들이고, $n$이 커지면 이웃한 두 점의 거리가 $0$으로 갑니다. (2)가 말하는 대로 이 점들 전체는 단위원에서 조밀합니다. 한편 $1$의 궤도는 $\{1\}$뿐이므로, 조밀한 것은 $z_0$의 궤도가 아니라 역상입니다.
:::

:::example[선분에서 $2$의 역상]
$c = -2$이면 $\mathrm{J}_{-2}$는 실수 $-2$부터 $2$까지의 선분입니다. $z_0 = 2$의 역상은 $f_{-2}(z) = 2$인 $2$와 $-2$이고, 그다음은 $z^2 = 0$인 $0$이 더해지며, 그다음은 $z^2 = 2$인 $\sqrt2$와 $-\sqrt2$가 더해집니다. $t = 2\cos\theta$이면 $f_{-2}(t) = 2\cos 2\theta$이므로 $n$번째까지의 역상은 $2\cos\frac{2\pi k}{2^n}$($k$는 정수) 꼴의 수이고, 이 수들은 선분에서 조밀합니다.
:::

:::counterexample[$z_0$이 줄리아 집합의 점이 아닌 경우]
(2)에서 $z_0 \in \mathrm{J}_c$를 뺄 수 없습니다. $c = 0$이고 $z_0 = 0$이면 $f_0^n(z) = 0$인 점은 $0$뿐입니다. 이 집합은 단위원 $\mathrm{J}_0$의 부분집합도 아니고 단위원의 어느 점에도 가깝지 않습니다. 증명에서 $z_0 = 0$인 경우를 따로 다룬 것이 이 때문입니다. 실제로 $|w| < 1$인 $w$에서 $f_0^n(w) = w^{2^n}$이므로, 고정점 $0$에는 $q^{2^n}$의 빠르기로 다가가는 점이 있습니다.
:::

:::example[(1)의 가정이 성립하는 경우]
(1)은 만나지 않는 함수 $b$가 있으면 무슨 일이 생기는지를 말할 뿐, 그런 $b$가 없다고 말하지 않습니다. $c = 0$, $\zeta = 1$, $D = B(1, \frac12)$이고 $b$가 값이 $0$인 상수함수이면, $D$에는 $0$이 없으므로 모든 $n$에서 $f_0^n(z) = z^{2^n} \ne 0$입니다. (1)이 말하는 $w$로는 $D$ 안의 $|w| < 1$인 아무 점이나 잡을 수 있고, $b(w) = 0$은 과연 $f_0$의 고정점입니다.
:::

## 확인 질문

:::check[$2^n$제곱근을 취하지 않으면?]
(1)의 증명에서 $2^n$제곱근 $G_n$ 대신 $h_n$ 자체를 쓰면 어디에서 막힐까요?

---

(나)에서 막힙니다. $p$에서 $|h_n(p)|$는 $n$이 커질 때 한없이 커지므로 $(h_n)$은 국소 유계가 아니고 몽텔 정리의 (1)을 쓸 수 없습니다. $2^n$제곱근을 취하면 $\mathrm{K}_c$ 밖에서의 크기가 $\exp(\operatorname{grn}_c)$로 수렴하도록 눌립니다.
:::

:::check[$\mathrm{J}_c$가 유한집합이면 왜 안 되는가?]
$f_c$가 짝함수라는 것이 (3)의 증명에서 어떤 일을 하는지 말해 보세요.

---

고립점이 있으면 $\mathrm{J}_c$는 하나의 주기 궤도이고 $f_c$는 그 위에서 단사입니다. 그런데 $\mathrm{J}_c$는 $z$와 함께 $-z$도 원소로 갖고 $f_c$는 두 점을 같은 점으로 옮깁니다. 단사라면 $z = -z$여야 하므로 $\mathrm{J}_c$에 남을 수 있는 점은 $0$뿐이고, 이것은 $c = 0$일 때의 단위원과 맞지 않습니다.
:::
