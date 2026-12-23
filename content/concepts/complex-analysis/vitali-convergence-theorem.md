---
title: 비탈리의 수렴 정리
title_en: Vitali's Convergence Theorem
aliases: [비탈리 정리, 정칙함수열의 비탈리 정리, Vitali's theorem, Vitali convergence theorem for holomorphic functions]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "영역 G 위의 국소 유계인 정칙함수열이, G 안에 집적점을 갖는 집합의 점마다 수렴하면 G 전체에서 어떤 정칙함수로 국소적으로 고르게 수렴한다. 그래서 국소 유계인 정칙함수열이 수렴하는 점의 집합은 G 전체이거나 G 안에 집적점을 갖지 않는다."
requires: [montel-theorem, locally-bounded-family, locally-uniform-convergence, identity-theorem, weierstrass-convergence-theorem, zero-derivative-on-a-region, limit-of-complex-function, convergence-of-complex-sequences, complex-derivative, complex-derivative-rules, complex-triangle-inequality, modulus-of-complex-number, power-of-a-complex-number, complex-conjugate, complex-plane-as-metric-space, open-set-in-metric-space, complex-exponential-function, derivative-of-complex-exponential, complex-exponential-is-onto, laws-of-exponential-function, limit-of-compound-interest, complex-number, complex-field]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "6.2절 Montel's theorem, Exercise 6.2.3 (Vitali's theorem) 과 그 앞의 문단 (p.155)"
    checked: original
    note: "(1)의 진술의 근거이다. 출처는 증명을 연습문제로 둔다. 이 항목은 몽텔 정리로 얻은 부분수열 하나의 극한 f 를 잡고, 수렴하는 모든 부분수열의 극한이 일치 정리에 의해 f 임을 보인 뒤 몽텔 정리의 (3)을 쓴다."
  - ref: qu-univalent-functions
    loc: "1.1절, Theorem 1.1.7, p.7"
    checked: original
    note: "(1)의 진술의 근거이다. 출처는 증명을 다른 책에 맡긴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리와 위상, 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 집적점은 [[limit-of-complex-function|복소함수의 극한]], 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. 국소 유계인 함수열은 [[locally-bounded-family|국소 유계인 함수족]], 국소적으로 고른 수렴은 [[locally-uniform-convergence|국소적으로 고른 수렴]], 복소수열의 수렴과 극한은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 것이다.

$G$를 영역, $(f_n)$을 국소 유계인 정칙함수 $f_n : G \to \mathbb{C}$의 열이라 하자.

1. (**비탈리의 수렴 정리**) $E \subseteq G$이고 $G$의 어떤 점이 $E$의 집적점이며, $E$의 모든 점 $w$에서 복소수열 $(f_n(w))$가 수렴한다고 하자. 그러면 $(f_n)$은 어떤 정칙함수 $f : G \to \mathbb{C}$로 국소적으로 고르게 수렴한다.
2. (극한을 알아보기) (1)의 가정에서 $g : G \to \mathbb{C}$가 정칙함수이고 $E$의 모든 점 $w$에서 $g(w) = \lim_{n \to \infty} f_n(w)$이면, (1)의 극한 $f$는 $g$이다.
3. (수렴하는 점의 집합) $C = \{z \in G : (f_n(z)) \text{가 수렴한다}\}$로 두자. $C = G$이거나, $G$의 어느 점도 $C$의 집적점이 아니다.
:::

:::english
Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers those of the entry on the field of complex numbers, and moduli those of the entry on the modulus. The metric and topology of $\mathbb{C}$ and open balls $B(a, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. Regions are those of the entry on regions and functions with zero derivative, cluster points those of the entry on limits of complex functions, and holomorphic functions those of the entry on the complex derivative. Locally bounded sequences of functions are those of the entry on locally bounded families, locally uniform convergence is that of the entry on locally uniform convergence, and convergence and limits of complex sequences those of the entry on convergence of complex sequences.

Let $G$ be a region and $(f_n)$ a locally bounded sequence of holomorphic functions $f_n : G \to \mathbb{C}$.

1. (**Vitali's convergence theorem**) Suppose that $E \subseteq G$, that some point of $G$ is a cluster point of $E$, and that the complex sequence $(f_n(w))$ converges for every point $w$ of $E$. Then $(f_n)$ converges locally uniformly to some holomorphic function $f : G \to \mathbb{C}$.
2. (Recognizing the limit) Under the assumptions of (1), if $g : G \to \mathbb{C}$ is holomorphic and $g(w) = \lim_{n \to \infty} f_n(w)$ for every point $w$ of $E$, then the limit $f$ of (1) is $g$.
3. (The set of points of convergence) Let $C = \{z \in G : (f_n(z)) \text{ converges}\}$. Either $C = G$, or no point of $G$ is a cluster point of $C$.
:::

## 직관

[[montel-theorem|몽텔 정리]]는 국소 유계인 정칙함수열에서 수렴하는 부분수열을 뽑아 줍니다. 부분수열마다 극한이 다를 수 있다는 것이 문제인데, 작은 집합 $E$에서 원래의 열이 수렴한다는 정보가 이 문제를 없앱니다. 어느 부분수열이든 $E$에서는 같은 값으로 가므로, 두 극한은 $E$에서 같은 정칙함수입니다. $E$의 점들이 $G$ 안의 한 점으로 모여들면 [[identity-theorem|일치 정리]]에 의해 두 극한은 $G$ 전체에서 같습니다. 극한이 하나뿐이므로 부분수열이 아니라 열 전체가 수렴합니다.

[[identity-theorem|일치 정리]]는 정칙함수 하나의 값이 작은 집합에서 정해진다고 말하고, 비탈리의 수렴 정리는 정칙함수열의 수렴이 작은 집합에서 정해진다고 말합니다. 영역이라는 가정과 집적점이 $G$ 안에 있다는 가정은 이 증명에서 일치 정리를 쓰는 데 들어가고, 국소 유계라는 가정은 몽텔 정리를 쓰는 데 들어갑니다.

(3)은 국소 유계인 정칙함수열이 $G$의 일부에서만 수렴한다면, 수렴하는 점들이 $G$의 어느 점으로도 모여들지 않는다는 말입니다. 예를 들어 $G$ 안의 한 원판에서는 모두 수렴하면서 $G$의 다른 어떤 점에서는 수렴하지 않는 일은 일어나지 않습니다.

## 증명

"몽텔 (n)"은 [[montel-theorem|몽텔 정리]]의 번호입니다.

:::idea
국소적으로 고르게 수렴하는 부분수열 하나의 극한을 $f$라 하고, 국소적으로 고르게 수렴하는 다른 부분수열의 극한도 모두 $f$임을 일치 정리로 보인다. 그러면 몽텔 (3)이 전체 열의 수렴을 준다.
:::

:::hint
$(f_n)$의 두 부분수열이 $g$와 $h$로 국소적으로 고르게 수렴한다고 하세요. $E$의 점 $w$에서 $g(w)$와 $h(w)$는 어떤 수열의 극한입니까?
:::

:::proof
**1의 증명.** $G$의 점 $z_0$이 $E$의 집적점이라 하자. $E$의 점 $w$에서 $\lambda(w) = \lim_{n \to \infty} f_n(w)$로 두자.

(가) *$(f_n)$의 부분수열이 함수 $h : G \to \mathbb{C}$로 국소적으로 고르게 수렴하면, $h$는 정칙함수이고 $E$의 모든 점 $w$에서 $h(w) = \lambda(w)$이다.* [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (1)에 의해 $h$는 정칙함수이다. [[locally-uniform-convergence|국소적으로 고른 수렴]]의 (1)에 의해 $h(w)$는 $(f_n(w))$의 부분수열의 극한이고, $(f_n(w))$가 수렴하므로 [[convergence-of-complex-sequences|복소수열의 수렴]]의 (2)에 의해 그 극한은 $\lambda(w)$이다.

(나) $(f_n)$은 국소 유계이므로 몽텔 (1)의 (i)에 의해 $(f_n)$의 부분수열로서 어떤 정칙함수 $f$로 국소적으로 고르게 수렴하는 것이 있다. 이런 $f$ 하나를 정해 두자. $(f_n)$의 부분수열이 함수 $h : G \to \mathbb{C}$로 국소적으로 고르게 수렴한다고 하자. (가)를 $f$와 $h$에 쓰면 $E$의 모든 점 $w$에서 $f(w) = \lambda(w) = h(w)$이므로
$$
E \subseteq \{z \in G : f(z) = h(z)\}
$$
이다. $z_0$은 $E$의 집적점이므로 오른쪽 집합의 집적점이다([[limit-of-complex-function|복소함수의 극한]]의 (1)의 (i)). $G$는 영역이고 $z_0 \in G$이므로 [[identity-theorem|일치 정리]]의 (2)에 의해 $h = f$이다.

(다) (나)에 의해 $(f_n)$의 부분수열이 국소적으로 고르게 수렴할 때마다 그 극한은 $f$이다. $(f_n)$은 국소 유계이므로 몽텔 (3)에 의해 $(f_n)$은 $f$로 국소적으로 고르게 수렴한다.

**2의 증명.** $(f_n)$은 그 자신의 부분수열이므로 (가)에 의해 $E$의 모든 점 $w$에서 $f(w) = \lambda(w) = g(w)$이다. (나)에서와 같이 $z_0$은 $\{z \in G : f(z) = g(z)\}$의 집적점이므로 [[identity-theorem|일치 정리]]의 (2)에 의해 $f = g$이다.

**3의 증명.** $G$의 어떤 점이 $C$의 집적점이라 하자. $E = C$로 (1)을 쓰면 $(f_n)$은 $G$에서 국소적으로 고르게 수렴하고, 따라서 $G$의 모든 점에서 $(f_n(z))$가 수렴한다. 곧 $C = G$이다.
:::

## 예시와 반례

:::example[실수에서 알던 극한을 복소평면으로 넓히기]
$G = \mathbb{C}$에서 $f_n(z) = (1 + z/n)^n$으로 정합시다. $f_n$은 정칙함수입니다([[complex-derivative-rules|복소 미분의 법칙]]의 (4), (5)). 실수 $t \ge 0$에서 $1 + t/n \le \exp(t/n)$이고 $\exp(t/n)^n = \exp(t)$이므로([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4), (3)), [[complex-triangle-inequality|복소수의 삼각부등식]]에 의해
$$
\begin{aligned}
|f_n(z)| &= |1 + z/n|^n \\
&\le (1 + |z|/n)^n \\
&\le \exp(|z|)
\end{aligned}
$$
입니다. $B(a, 1)$에서 모든 $|f_n|$이 $\exp(|a| + 1)$ 이하이므로 $(f_n)$은 국소 유계입니다.

$E = \iota(\mathbb{R})$로 둡시다. $0$은 $E$의 집적점입니다. 실수 $x$에서 $f_n(\iota(x))$는 실수 $(1 + x/n)^n$을 옮긴 것이고([[power-of-a-complex-number]]의 (5)), 이 수열은 $\exp(x)$로 수렴합니다([[limit-of-compound-interest|복리의 극한]]의 (2)). 복소 지수함수 $\exp$는 정함수이고 $\exp(\iota(x)) = \iota(\exp(x))$이므로([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1), [[complex-exponential-function|복소 지수함수]]의 (2)), (1)과 (2)에 의해 $(f_n)$은 $\exp$로 국소적으로 고르게 수렴합니다. 특히 모든 복소수 $z$에서 $(1 + z/n)^n$은 $\exp(z)$로 수렴합니다.
:::

:::counterexample[수렴하는 점들이 $G$ 밖의 점으로만 모일 때]
$G = \mathbb{C} - \{0\}$에서 $f_n(z) = (-1)^n(\exp(2\pi i/z) - 1)$로 정합시다. $G$는 영역이고($0$을 뺀 평면은 두 점을 $0$을 피해 이을 수 있습니다) $|f_n|$은 $n$과 상관없는 연속함수이므로 $(f_n)$은 국소 유계입니다. $E = \{1/m : m \in \mathbb{N}\}$의 점에서는 $\exp(2\pi i m) = 1$이므로 모든 $f_n$의 값이 $0$입니다. $E$의 집적점은 $0$인데 $0 \notin G$입니다. $z = 2$에서는 $1/z = 1/2$이 정수가 아니므로 $\exp(2\pi i/z) \ne 1$이고([[complex-exponential-is-onto|복소 지수함수의 상]]의 (3)), $(f_n(2))$는 $0$이 아닌 두 수 $c$와 $-c$를 번갈아 가지므로 수렴하지 않습니다.
:::

:::counterexample[영역이 아닌 열린집합 위의 열]
$G = B(0, 1) \cup B(3, 1)$에서, $B(0, 1)$에서는 $f_n(z) = 0$, $B(3, 1)$에서는 $f_n(z) = (-1)^n$으로 정합시다. 두 원판은 서로 만나지 않으므로 $f_n$은 정칙함수이고([[complex-derivative|복소 미분]]의 (4)의 (ii)), $|f_n| \le 1$이므로 $(f_n)$은 국소 유계입니다. $E = B(0, 1)$의 모든 점에서 수렴하고 $0$은 $E$의 집적점이지만, $B(3, 1)$의 어느 점에서도 수렴하지 않습니다.
:::

## 확인 질문

:::check[$E$가 $G$의 무한 부분집합이기만 하면 (1)의 결론이 성립하는가?]
그렇지 않습니다. $G = \mathbb{C}$, $f_n(z) = (-1)^n(\exp(2\pi i z) - 1)$, $E = \iota(\mathbb{Z})$로 두면 $E$는 무한집합이고 $E$의 모든 점에서 $f_n$의 값은 $0$입니다. $|f_n|$이 $n$과 상관없는 연속함수이므로 $(f_n)$은 국소 유계입니다. 그러나 $z = 1/2$에서 $\exp(2\pi i z) \ne 1$이므로 $(f_n(1/2))$은 수렴하지 않습니다. 서로 다른 두 정수의 거리는 $1$ 이상이어서 $\iota(\mathbb{Z})$에는 집적점이 없습니다.
:::

:::check[(2)에서 $g$가 정칙이라는 가정을 연속으로 바꿀 수 있는가?]
바꿀 수 없습니다. $G = \mathbb{C}$, $E = \iota(\mathbb{R})$이고 모든 $n$에서 $f_n(z) = z$라 합시다. 켤레를 취하는 함수 $g(z) = \overline{z}$([[complex-conjugate]])는 연속이고 $E$의 모든 점 $w$에서 $g(w) = w$이지만, 극한은 $f(z) = z$이고 $f(i) = i \ne -i = g(i)$입니다. $E$가 $G$에서 조밀하다면 두 연속함수가 $E$에서 같을 때 $G$에서도 같지만, 집적점이 있다는 것만으로는 그렇지 않습니다.
:::
