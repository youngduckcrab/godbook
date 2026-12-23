---
title: 조밀한 집합에서의 수렴
title_en: Convergence on a Dense Set
aliases: [국소 유계인 정칙함수열의 수렴 판정, 조밀한 집합에서 수렴하는 정칙함수열, convergence of a locally bounded sequence on a dense set]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "열린집합 G 위의 정칙함수열이 국소 유계이고 G 의 조밀한 부분집합의 점마다 값의 수열이 수렴하면, 이 열은 G 에서 어떤 정칙함수로 국소적으로 고르게 수렴한다. 특히 국소 유계인 정칙함수열이 G 의 모든 점에서 점별 수렴하면 국소적으로 고르게 수렴한다."
requires: [locally-bounded-family, locally-uniform-convergence, weierstrass-convergence-theorem, uniformly-cauchy-sequence-of-maps, convergence-of-complex-sequences, compact-space, compact-subsets-of-complex-plane, pointwise-convergence, dense-subset, interior-and-closure, subspace-topology, open-ball-is-open, open-set-in-metric-space, continuity-in-metric-spaces, complex-plane-as-metric-space, complex-triangle-inequality, modulus-of-complex-number, complex-derivative, complex-derivative-rules, derivative-of-complex-exponential, addition-law-of-complex-exponential, continuity-of-complex-exponential, rationals-are-dense, complex-number, complex-field]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "6.1절 Equicontinuity and the Arzelà–Ascoli theorem, 6.1.1 소절 Convergence of subsequences, Exercise 6.1.3 (p.149); 6.1.3 소절 Arzelà–Ascoli, Theorem 6.1.6 의 증명의 뒷부분 (pp.151–152), Exercise 6.1.10, Exercise 6.1.12 (p.153); 6.2절 Theorem 6.2.2 의 증명 (p.154)"
    checked: original
    note: "출처 Theorem 6.1.6 은 콤팩트 거리공간 위의 점마다 유계이고 동등연속인 함수열이 고르게 수렴하는 부분수열을 갖는다는 정리이다. 이 항목의 (1)은 그 증명 가운데 조밀한 집합에서 점별 수렴하는 부분수열을 얻은 뒤의 부분을 떼어 정칙함수열의 진술로 적은 것이다. 출처는 점별 수렴하는 조밀한 가산집합 D 에서 유한 개의 점 x₁, …, x_k 를 잡고 ε/3 을 셋 더한다. 이 항목은 번호 하나가 통하는 부분집합들이 합집합에 닫혀 있다는 것으로 유한 덮개를 다루고, D 가 가산이라고 가정하지 않는다. 출처의 동등연속 대신 국소 유계인 함수족의 같은 립시츠 상수를 쓰는데, 출처도 Theorem 6.2.2 의 증명(p.154)에서 국소 유계로부터 동등연속을 얻는다. (2)는 콤팩트 거리공간에서 동등연속인 열이 점별 수렴하면 고르게 수렴함을 보이라는 출처 Exercise 6.1.12 와 짝이 되는 진술이다. 반례 '정칙함수가 아닐 때'의 함수는 출처 Exercise 6.1.10 의 nx/(1 + (nx)²)에서 x 대신 |z| 를 넣은 것이다. Exercise 6.1.3 은 한 조밀한 집합에서는 1 로, 다른 조밀한 집합에서는 0 으로 수렴하는 연속함수열을 만드는 문제이다. 실수 위의 함수이지만, 유계인 연속함수열이 조밀한 집합에서 수렴하는 것만으로는 (1)과 같은 결론을 얻을 수 없다는 것을 이 문제도 보여 준다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리와 위상, 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. 국소 유계인 함수열은 [[locally-bounded-family|국소 유계인 함수족]], 국소적으로 고른 수렴은 [[locally-uniform-convergence|국소적으로 고른 수렴]], 점별 수렴은 [[pointwise-convergence|사상의 열과 점별 수렴]], 복소수열의 수렴과 극한은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이다. $D \subseteq G$가 **$G$에서 조밀하다**는 것은 정확히, $G$의 모든 점 $a$와 모든 실수 $\delta > 0$에 대하여 $D \cap B(a, \delta) \ne \emptyset$일 때이다. 이것은 $G$에 부분공간 위상을 줄 때 $D$가 [[dense-subset|조밀한 부분집합]]의 뜻으로 $G$에서 조밀하다는 말과 같다(아래 증명).

$(f_n)$을 국소 유계인 정칙함수 $f_n : G \to \mathbb{C}$의 열이라 하자.

1. (**조밀한 집합에서의 수렴**) $D$가 $G$에서 조밀하고 $D$의 모든 점 $u$에서 복소수열 $(f_n(u))$가 수렴한다고 하자. 그러면 $(f_n)$은 어떤 정칙함수 $f : G \to \mathbb{C}$로 국소적으로 고르게 수렴한다.
2. (점별 수렴이면 된다) $(f_n)$이 함수 $f : G \to \mathbb{C}$로 점별 수렴하면, $f$는 정칙함수이고 $(f_n)$은 $f$로 국소적으로 고르게 수렴한다.
3. (극한을 알아보기) (1)의 가정에서 $g : G \to \mathbb{C}$가 연속이고 $D$의 모든 점 $u$에서 $g(u) = \lim_{n \to \infty} f_n(u)$이면, (1)의 극한 $f$는 $g$이다.
:::

:::english
Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ those of the entry on the field of complex numbers, and moduli those of the entry on the modulus. The metric and topology of $\mathbb{C}$ and open balls $B(a, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. Holomorphic functions are those of the entry on the complex derivative. Locally bounded sequences of functions are those of the entry on locally bounded families, locally uniform convergence is that of the entry on locally uniform convergence, pointwise convergence that of the entry on pointwise convergence, and convergence and limits of complex sequences those of the entry on convergence of complex sequences.

Below, $G$ is an open set of $(\mathbb{C}, d)$. A subset $D \subseteq G$ is **dense in $G$** exactly when $D \cap B(a, \delta) \ne \emptyset$ for every point $a$ of $G$ and every real $\delta > 0$. This is the same as saying that $D$ is dense in $G$ in the sense of the entry on dense subsets, when $G$ carries the subspace topology (see the proof).

Let $(f_n)$ be a locally bounded sequence of holomorphic functions $f_n : G \to \mathbb{C}$.

1. (**Convergence on a dense set**) Suppose $D$ is dense in $G$ and the complex sequence $(f_n(u))$ converges for every point $u$ of $D$. Then $(f_n)$ converges locally uniformly to some holomorphic function $f : G \to \mathbb{C}$.
2. (Pointwise convergence suffices) If $(f_n)$ converges pointwise to a function $f : G \to \mathbb{C}$, then $f$ is holomorphic and $(f_n)$ converges locally uniformly to $f$.
3. (Recognizing the limit) Under the assumptions of (1), if $g : G \to \mathbb{C}$ is continuous and $g(u) = \lim_{n \to \infty} f_n(u)$ for every point $u$ of $D$, then the limit $f$ of (1) is $g$.
:::

## 직관

보통은 많은 점에서 수렴한다고 해서 다른 점에서도 수렴한다고 할 수 없습니다. 국소 유계인 정칙함수열은 다릅니다. 작은 원판 위에서 모든 $f_n$이 같은 립시츠 상수 $L$로 천천히 변하기 때문입니다. $z$ 가까이에 수렴을 아는 점 $u$가 있으면
$$
\begin{aligned}
&|f_n(z) - f_m(z)| \\
&\quad \le |f_n(z) - f_n(u)| \\
&\qquad + |f_n(u) - f_m(u)| \\
&\qquad + |f_m(u) - f_m(z)|
\end{aligned}
$$
이고, 첫째와 셋째 항은 $n$, $m$과 상관없이 $L|z - u|$ 이하, 가운데 항은 $n$, $m$이 크면 작습니다. 점 $u$ 하나가 자기 둘레의 작은 원판 전체를 책임지는 셈입니다.

원판 하나에서 통하는 번호가 있으면, 콤팩트 집합을 그런 원판 유한 개로 덮어 번호 하나로 묶습니다. 조밀하다는 것은 모든 점 가까이에 그런 $u$가 있다는 뜻으로만 쓰입니다.

## 증명

"족 (n)"은 [[locally-bounded-family|국소 유계인 함수족]], "국소 (n)"은 [[locally-uniform-convergence|국소적으로 고른 수렴]], "콤팩트 (n)"은 [[compact-space]]의 번호입니다.

:::idea
$\varepsilon$을 고정하고, 한 번호부터 모든 점에서 $|f_n - f_m| < \varepsilon$인 $G$의 부분집합을 모은다. $G$의 점마다 그런 원판이 있고, 이 집합족은 합집합에 닫혀 있으므로 모든 콤팩트 부분집합이 여기에 든다. 그러면 콤팩트 집합 위에서 고르게 코시이고, $\mathbb{C}$가 완비이므로 고르게 수렴한다.
:::

:::hint
$B(a, r)$에서 모든 $|f_n| \le M$이고 $L = 2M/r$일 때, $D \cap B(a, \delta)$의 점 $u$ 하나로 $B(a, \delta)$ 전체를 다루려면 $\delta$를 얼마로 하면 되는지 보세요. $B(a, \delta)$의 점과 $u$ 사이의 거리는 $2\delta$보다 작습니다.
:::

:::proof
**조밀의 두 뜻.** $G$에 부분공간 위상을 주면, [[interior-and-closure|내부와 폐포]]의 (6)에 의해 $G$에서의 $D$의 폐포가 $G$인 것은 정확히 $G - D$의 내부가 공집합일 때이다. [[subspace-topology]]의 (3)의 (ii)에 의해 부분공간 $G$의 열린집합은 $G$의 부분집합인 $(\mathbb{C}, d)$의 열린집합이다($G$가 열린집합이므로). 따라서 $G - D$의 내부가 공집합이 아닌 것은 정확히 $B(a, \delta) \subseteq G - D$인 $a \in G$와 $\delta > 0$이 있을 때이다. $D \cap B(a, \delta) = \emptyset$인 $a \in G$와 $\delta > 0$이 있으면, $\delta$를 줄여 $B(a, \delta) \subseteq G$로 할 수 있고 이때 $B(a, \delta) \subseteq G - D$이다. 따라서 두 뜻은 같다.

**1의 증명.** 실수 $\varepsilon > 0$에 대하여, $G$의 부분집합 $S$ 가운데 "자연수 $N$이 있어 $n, m \ge N$인 모든 자연수 $n$, $m$과 $S$의 모든 $z$에서 $|f_n(z) - f_m(z)| < \varepsilon$이다"를 만족하는 것 전체의 집합족을 $\mathcal{K}_\varepsilon$이라 하자.

(가) *$G$의 모든 점 $a$에 대하여 $B(a, \delta) \in \mathcal{K}_\varepsilon$인 $\delta > 0$이 있다.* $(f_n)$이 국소 유계이므로 $B(a, r) \subseteq G$인 $r > 0$과 실수 $M$이 있어 모든 $n$과 $B(a, r)$의 모든 $z$에서 $|f_n(z)| \le M$이다. $|f_1(a)| \le M$이므로 $M \ge 0$이다. $L = 2M/r$로 두고
$$
\delta = \min\Bigl\{\frac{r}{2},\ \frac{\varepsilon}{8(L + 1)}\Bigr\}
$$
으로 두자. $\delta > 0$이다. $D$가 $G$에서 조밀하므로 $D \cap B(a, \delta)$의 점 $u$가 있다. $z \in B(a, \delta)$라 하자. $z$와 $u$는 모두 $B(a, r/2)$의 점이고 $|z - u| < 2\delta$이므로, 족 (2)의 (ii)에 의해 모든 $n$에서
$$
\begin{aligned}
|f_n(z) - f_n(u)| &\le L\,|z - u| \\
&\le 2L\delta \\
&\le \frac{\varepsilon}{4}
\end{aligned}
$$
이다. $(f_n(u))$는 수렴하므로 [[convergence-of-complex-sequences|복소수열의 수렴]]의 (5)에 의해 코시 수열이고, 자연수 $N$이 있어 $n, m \ge N$이면 $|f_n(u) - f_m(u)| < \varepsilon/4$이다. $u$와 $N$은 $z$와 상관없이 정해졌다. 따라서 $n, m \ge N$인 모든 $n$, $m$과 $B(a, \delta)$의 모든 $z$에서 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (5)를 두 번 써서
$$
\begin{aligned}
&|f_n(z) - f_m(z)| \\
&\quad \le |f_n(z) - f_n(u)| \\
&\qquad + |f_n(u) - f_m(u)| \\
&\qquad + |f_m(u) - f_m(z)| \\
&\quad < \frac{3\varepsilon}{4} < \varepsilon
\end{aligned}
$$
을 얻는다.

(나) *$K$가 $\mathbb{C}$의 콤팩트 부분집합이고 $K \subseteq G$이면 $K \in \mathcal{K}_\varepsilon$이다.* $\emptyset \in \mathcal{K}_\varepsilon$이고, $S$, $T \in \mathcal{K}_\varepsilon$에서 통하는 번호가 $N_1$, $N_2$이면 $S \cup T$에서 $\max\{N_1, N_2\}$가 통하므로 $S \cup T \in \mathcal{K}_\varepsilon$이다. 따라서 $\mathcal{K}_\varepsilon$은 콤팩트 (1)의 가정을 만족한다. $\mathcal{K}_\varepsilon$의 원소 가운데 $(\mathbb{C}, d)$의 열린집합인 것 전체의 집합족을 $\mathcal{V}$라 하자. (가)와 [[open-ball-is-open|열린 공은 열린집합]]의 (1)에 의해 $K \subseteq G \subseteq \bigcup \mathcal{V}$이다. 콤팩트 (3)에 의해 $K \subseteq \bigcup \mathcal{E}$인 $\mathcal{V}$의 유한 부분족 $\mathcal{E}$가 있고, 콤팩트 (1)의 (i)에 의해 $\bigcup \mathcal{E} \in \mathcal{K}_\varepsilon$이다. $\bigcup \mathcal{E}$에서 통하는 번호는 그 부분집합 $K$에서도 통한다.

(다) *극한.* $K$가 (나)와 같은 집합이면, 모든 $\varepsilon > 0$에서 $K \in \mathcal{K}_\varepsilon$이므로 $(f_n|_K)$는 고르게 코시이다. $\mathbb{C}$는 [[convergence-of-complex-sequences|복소수열의 수렴]]의 (5)에 의해 완비이므로, [[uniformly-cauchy-sequence-of-maps|고르게 코시인 사상의 열]]의 (3)에 의해 $(f_n|_K)$는 점별 극한을 갖고 그것으로 고르게 수렴한다. $G$의 점 $z$마다 $K = \{z\}$는 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (2)에 의해 콤팩트이므로 $(f_n(z))$는 수렴한다. 그 극한은 하나뿐이므로 $f(z) = \lim_{n \to \infty} f_n(z)$로 함수 $f : G \to \mathbb{C}$가 정해진다([[pointwise-convergence|사상의 열과 점별 수렴]]의 (4)). (나)와 같은 모든 $K$에서 $(f_n|_K)$의 점별 극한은 $f|_K$이고 $(f_n)$은 $K$ 위에서 $f|_K$로 고르게 수렴한다. 국소 (2)에 의해 $(f_n)$은 $f$로 국소적으로 고르게 수렴하고, [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (1)에 의해 $f$는 정칙함수이다. $G = \emptyset$이면 $f$는 빈 함수이고 모든 문장이 공허하게 참이다.

**2의 증명.** $G$는 $G$에서 조밀하고($a \in G \cap B(a, \delta)$), 점별 수렴의 뜻에 의해 $G$의 모든 점 $u$에서 $(f_n(u))$가 $f(u)$로 수렴한다. (1)을 $D = G$로 쓰면 $(f_n)$은 어떤 정칙함수 $h$로 국소적으로 고르게 수렴한다. 국소 (1)에 의해 $(f_n)$은 $h$로 점별 수렴하므로 [[pointwise-convergence|사상의 열과 점별 수렴]]의 (3)에 의해 $h = f$이다.

**3의 증명.** $f$는 정칙함수이므로 연속이고([[complex-derivative|복소 미분]]의 (3)), 국소 (1)에 의해 $D$의 모든 $u$에서 $f(u) = \lim_{n \to \infty} f_n(u) = g(u)$이다. $a \in G$이고 $\varepsilon > 0$이라 하자. $f$와 $g$가 $a$에서 연속이므로 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)에 의해 $\delta > 0$이 있어, $G \cap B(a, \delta)$의 모든 $z$에서 $|f(z) - f(a)| < \varepsilon$이고 $|g(z) - g(a)| < \varepsilon$이다. $D \cap B(a, \delta)$의 점 $u$를 하나 잡으면
$$
\begin{aligned}
&|f(a) - g(a)| \\
&\quad \le |f(a) - f(u)| \\
&\qquad + |g(u) - g(a)| \\
&\quad < 2\varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수였으므로 $f(a) = g(a)$이다.
:::

## 예시와 반례

:::example[$\exp(z^n)$의 열]
$G = B(0, 1)$에서 $f_n(z) = \exp(z^n)$으로 정합시다. $f_n$은 정칙함수의 합성이므로 정칙함수입니다([[complex-derivative-rules|복소 미분의 법칙]]의 (4), (5)와 [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)). $|z^n| < 1$이므로 $|f_n(z)| = \exp(\operatorname{Re}(z^n)) \le \exp(1)$이고([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)), 이 열은 국소 유계입니다. 점 $z$마다 $z^n$은 $0$으로 가고 $\exp$는 연속이므로([[continuity-of-complex-exponential|복소 지수함수의 연속]]의 (3)) $f_n(z)$는 $\exp(0) = 1$로 갑니다. (2)에 의해 이 열은 값이 $1$인 상수함수로 국소적으로 고르게 수렴합니다. 원판마다 $|f_n(z) - 1|$을 어림하지 않고도 고른 수렴을 얻었습니다.
:::

:::example[$G$의 유리점]
실수부와 허수부가 모두 유리수인 $G$의 점 전체의 집합 $D$는 $G$에서 조밀합니다. $a \in G$이고 $\delta > 0$이면 $B(a, \delta') \subseteq G$이고 $\delta' \le \delta$인 $\delta' > 0$이 있고, $\operatorname{Re} a$와 $\operatorname{Im} a$에 $\delta'/2$보다 가까운 유리수 $p$, $q$를 잡으면([[rationals-are-dense|유리수의 조밀성]]) $|p + qi - a| < \delta'$이므로 $p + qi \in D \cap B(a, \delta)$입니다. 따라서 국소 유계인 정칙함수열이 $G$에서 국소적으로 고르게 수렴하는지는 유리점에서의 값의 수열만 보고 알 수 있습니다.
:::

:::counterexample[조밀하지 않은 집합에서만 수렴할 때]
$G = \mathbb{C}$, $D = \{0, 1\}$에서 $f_n(z) = (-1)^n z(z - 1)$로 정합시다. 모든 $n$에서 $|f_n(z)| = |z|\,|z - 1|$이고 이 값은 $n$과 상관없는 연속함수의 값이므로 $(f_n)$은 국소 유계입니다. $D$의 두 점에서는 모든 항이 $0$이므로 수렴합니다. 그러나 $z \ne 0$이고 $z \ne 1$이면 $f_n(z)$는 $0$이 아닌 두 수 $z(z - 1)$과 $-z(z - 1)$을 번갈아 가지므로 수렴하지 않습니다.
:::

:::counterexample[정칙함수가 아닐 때]
$G = \mathbb{C}$에서 $g_n(z) = n|z| / (1 + n^2|z|^2)$로 정한 (실수값을 $\iota$로 옮긴) 함수의 열을 봅시다. $2n|z| \le 1 + n^2|z|^2$이므로 $0 \le g_n(z) \le 1/2$이고 이 열은 국소 유계입니다. $z \ne 0$이면 $g_n(z) \le 1/(n|z|)$이고 $g_n(0) = 0$이므로 모든 점에서 $0$으로 수렴합니다. 그러나 $|z| = 1/n$인 점에서 $g_n(z) = 1/2$이므로 $0$을 중심으로 하는 어떤 원판 위에서도 고르게 수렴하지 않습니다. $g_n$은 연속이지만 정칙함수가 아니어서 (2)를 쓸 수 없습니다. $0$ 근처에서 점점 가파르게 변하므로 모든 $g_n$에 통하는 립시츠 상수가 없습니다.
:::

## 확인 질문

:::check[(1)에서 국소 유계라는 가정은 결론에서 거꾸로 따라 나오는가?]
그렇습니다. 정칙함수열이 국소적으로 고르게 수렴하면 그 열은 국소 유계입니다([[locally-bounded-family|국소 유계인 함수족]]의 (4)). 따라서 조밀한 집합 $D$의 모든 점에서 수렴하는 정칙함수열 $(f_n)$에 대하여, $(f_n)$이 국소적으로 고르게 수렴하는 것은 정확히 $(f_n)$이 국소 유계일 때입니다.
:::

:::check[(1)의 가정에서 $f_n'(a)$의 열은 $G$의 모든 점 $a$에서 수렴하는가?]
그렇습니다. $(f_n)$이 정칙함수 $f$로 국소적으로 고르게 수렴하므로, [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (2)에 의해 $(f_n')$도 $f'$으로 국소적으로 고르게 수렴합니다. $D$에서 알고 있던 것은 $f_n$의 값뿐이지만 도함수의 수렴까지 얻습니다.
:::
