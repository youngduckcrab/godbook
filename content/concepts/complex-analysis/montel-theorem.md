---
title: 몽텔 정리
title_en: Montel's Theorem
aliases: [정규족, 정칙함수의 정규족, normal family, Montel theorem, 정칙함수열의 수렴하는 부분수열]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "열린집합 G 위의 정칙함수들의 집합이 정규족이라는 것은 그 원소로 된 모든 열이 국소적으로 고르게 수렴하는 부분수열을 갖는 것이다. 국소 유계인 정칙함수족은 정규족이다. 거꾸로 정칙함수열 하나에 대해서는, 그 열이 국소 유계인 것과 모든 부분수열이 국소적으로 고르게 수렴하는 부분수열을 갖는 것이 같은 말이다."
requires: [locally-bounded-family, convergence-on-a-dense-set, locally-uniform-convergence, weierstrass-convergence-theorem, weakly-convergent-subsequence, rationals-are-countable, rationals-are-dense, recursion-theorem, well-ordering-principle, subsequence, sequence-in-a-space, pointwise-convergence, convergence-of-complex-sequences, continuity-of-complex-operations, complex-derivative, archimedean-property, modulus-of-complex-number, complex-plane-as-metric-space, open-set-in-metric-space, power-of-a-complex-number, complex-number, complex-field]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "6.2절 Montel's theorem, Definition 6.2.1, Theorem 6.2.2 (p.154), Exercise 6.2.1 (p.155); 6.1.3 소절 Arzelà–Ascoli, Theorem 6.1.6 의 증명 (pp.151–152), Corollary 6.1.8 (p.153), Exercise 6.1.13 (p.153); A.3.1 소절 Exercise A.3.9 (p.247)"
    checked: original
    note: "정의와 (1)의 근거이다. 출처는 열린집합 위의 정칙함수들의 집합을 'normal family' 라 하고, 극한이 그 집합에 들 필요가 없다는 것을 정의 안에 괄호로 적는다. 출처의 수렴은 콤팩트 부분집합마다의 고른 수렴이고, 국소적으로 고른 수렴과 같은 말이다. 출처는 (1)을 아르첼라–아스콜리 정리(Corollary 6.1.8)에서 얻는다. 거기서는 콤팩트 집합의 열로 G 를 채우고 콤팩트 집합마다 부분수열을 차례로 잡아 대각선을 취한다. 이 항목은 G 의 유리점을 전사로 늘어놓고, 유계인 복소수열마다 정해 둔 첨자열로 대각선 부분수열을 만든 뒤 조밀한 집합에서의 수렴을 쓴다. 유계인 수열마다 부분수열을 고르지 않기 위해서이다. 출처 Exercise 6.2.1 은 아무 정규족이 국소 유계임을 보이라는 문제이고, (2)는 이것을 함수열의 꼴로 진술한다. (3)은 거리공간의 수열이 p 로 수렴하는 것이 모든 부분수열이 p 로 수렴하는 부분수열을 갖는 것과 같다는 Exercise A.3.9 와 발상이 같다. 예시 '부분수열마다 극한이 다른 열'은, 값에 절댓값 1 인 상수를 거듭 곱한 열이 부분수열마다 다른 극한을 갖는다는 점에서 출처 Exercise 6.1.13 의 b)와 발상이 같다."
  - ref: qu-univalent-functions
    loc: "1.1절, Definition 1.1.4, Theorem 1.1.5 와 그 뒤 문단, p.7; p.36 의 부분수열 논법"
    checked: original
    note: "정의와 (1)의 진술의 근거이다. 출처는 영역 위의 해석함수들의 집합으로 정의하고, 정리의 증명은 다른 책에 맡기며, 정리 뒤에 'The converse is also true: every normal family is locally bounded.' 라고 적는다. (3)과 같이 서로 다른 극한으로 가는 부분수열이 없다는 것에서 전체 열의 수렴을 얻는 논법을 출처는 p.36 의 증명에서 쓴다."
  - ref: isabelle-hol-complex-analysis
    loc: "theorem Montel, Great_Picard.thy:784–997"
    checked: original
    note: "출처의 형식 진술은 콤팩트 집합마다 공통의 상계를 갖는 정칙함수족의 원소로 된 열에 대해, 국소적으로 고르게 수렴하는 부분수열과 그 정칙인 극한이 있다는 것이다. (1)의 (i)과 (ii)를 합친 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리와 위상, 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. 함수족과, 함수족과 함수열이 국소 유계라는 말은 [[locally-bounded-family|국소 유계인 함수족]], 국소적으로 고른 수렴은 [[locally-uniform-convergence|국소적으로 고른 수렴]]의 것이다. 사상의 열은 [[pointwise-convergence|사상의 열과 점별 수렴]], 부분수열은 [[sequence-in-a-space|위상공간의 수열과 수렴]]의 것이고, 첨자열은 [[subsequence]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이다.

**정규족.** $\mathcal{F}$를 $G$ 위의 함수족이라 하고 그 원소가 모두 정칙함수라 하자. $\mathcal{F}$가 **정규족**(normal family)이라는 것은 정확히, 모든 항이 $\mathcal{F}$의 원소인 모든 함수열 $(f_n)$에 대하여 $(f_n)$의 부분수열과 함수 $f : G \to \mathbb{C}$가 있어 그 부분수열이 $f$로 국소적으로 고르게 수렴할 때이다. $f$가 $\mathcal{F}$의 원소일 필요는 없다. [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (1)에 의해 $f$는 정칙함수이다.

아래에서 $(f_n)$은 정칙함수 $f_n : G \to \mathbb{C}$의 열이다.

1. (**몽텔 정리**)
   - (i) $(f_n)$이 국소 유계이면, $(f_n)$의 부분수열 가운데 어떤 정칙함수로 국소적으로 고르게 수렴하는 것이 있다.
   - (ii) $\mathcal{F}$가 $G$ 위의 국소 유계인 함수족이고 그 원소가 모두 정칙함수이면 $\mathcal{F}$는 정규족이다.
2. (함수열에 대한 역)
   - (i) $(f_n)$이 국소 유계가 아니면, $(f_n)$의 부분수열로서 그 어떤 부분수열도 국소적으로 고르게 수렴하지 않는 것이 있다.
   - (ii) 다음 셋은 서로 같은 말이다. (a) $(f_n)$은 국소 유계이다. (b) 함수족 $\{f_n : n \in \mathbb{N}\}$은 정규족이다. (c) $(f_n)$의 모든 부분수열은 국소적으로 고르게 수렴하는 부분수열을 갖는다.
3. (전체 열의 수렴) $(f_n)$이 국소 유계이고 $f : G \to \mathbb{C}$가 함수이며, $(f_n)$의 부분수열이 어떤 함수로 국소적으로 고르게 수렴할 때마다 그 극한이 $f$라고 하자. 그러면 $(f_n)$은 $f$로 국소적으로 고르게 수렴한다.
:::

:::english
Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ those of the entry on the field of complex numbers, and moduli those of the entry on the modulus. The metric and topology of $\mathbb{C}$ and open balls $B(a, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. Holomorphic functions are those of the entry on the complex derivative. Families of functions, and local boundedness of families and sequences of functions, are those of the entry on locally bounded families, and locally uniform convergence is that of the entry on locally uniform convergence. Sequences of maps are those of the entry on pointwise convergence, subsequences those of the entry on sequences in a topological space, and index sequences those of the entry on subsequences.

Below, $G$ is an open set of $(\mathbb{C}, d)$.

**Normal families.** Let $\mathcal{F}$ be a family of functions on $G$ all of whose elements are holomorphic. $\mathcal{F}$ is a **normal family** exactly when for every sequence $(f_n)$ all of whose terms are elements of $\mathcal{F}$ there are a subsequence of $(f_n)$ and a function $f : G \to \mathbb{C}$ such that the subsequence converges locally uniformly to $f$. The function $f$ need not be an element of $\mathcal{F}$. By (1) of the Weierstrass convergence theorem for sequences of holomorphic functions, $f$ is holomorphic.

Below, $(f_n)$ is a sequence of holomorphic functions $f_n : G \to \mathbb{C}$.

1. (**Montel's theorem**)
   - (i) If $(f_n)$ is locally bounded, then some subsequence of $(f_n)$ converges locally uniformly to a holomorphic function.
   - (ii) If $\mathcal{F}$ is a locally bounded family of functions on $G$ all of whose elements are holomorphic, then $\mathcal{F}$ is a normal family.
2. (Converse for sequences)
   - (i) If $(f_n)$ is not locally bounded, then $(f_n)$ has a subsequence none of whose subsequences converges locally uniformly.
   - (ii) The following three are equivalent. (a) $(f_n)$ is locally bounded. (b) The family $\{f_n : n \in \mathbb{N}\}$ is a normal family. (c) Every subsequence of $(f_n)$ has a subsequence that converges locally uniformly.
3. (Convergence of the whole sequence) Let $(f_n)$ be locally bounded and let $f : G \to \mathbb{C}$ be a function such that, whenever a subsequence of $(f_n)$ converges locally uniformly to some function, the limit is $f$. Then $(f_n)$ converges locally uniformly to $f$.
:::

## 직관

유계인 복소수열에는 수렴하는 부분수열이 있습니다. 몽텔 정리는 수 대신 정칙함수를 늘어놓았을 때의 같은 이야기입니다. "유계"의 자리에는 국소 유계가, "수렴"의 자리에는 국소적으로 고른 수렴이 옵니다.

한 점에서만 보면 값의 수열은 유계인 복소수열이므로 수렴하는 부분수열이 있습니다. 점을 하나 더 보려면 그 부분수열에서 다시 부분수열을 잡으면 됩니다. 이렇게 점을 하나씩 늘려 가면 자연수로 번호를 붙일 수 있는 점들까지는 부분수열 하나로 함께 다룰 수 있습니다. $G$가 공집합이 아니면 $G$의 점은 너무 많아서 전부에 번호를 붙일 수 없지만, 실수부와 허수부가 유리수인 점에는 붙일 수 있고 그런 점은 $G$의 모든 점 가까이에 있습니다. 나머지 점은 [[convergence-on-a-dense-set|조밀한 집합에서의 수렴]]이 맡습니다.

(1)은 그런 부분수열이 있다는 말일 뿐입니다. 증명은 첨자열 하나를 식으로 만들어 보이지만, 다른 부분수열이 다른 함수로 갈 수도 있습니다(아래 예시). 극한이 하나뿐이라는 것을 따로 알 때는 (3)에 의해 부분수열이 아니라 열 전체가 수렴합니다.

(2)는 국소 유계가 필요한 조건이기도 하다는 말입니다. 어느 점 둘레의 아무리 작은 원판에서도 열이 유계가 아니면, 그 점 가까이에서 값이 점점 커지는 항들만 뽑아낼 수 있습니다. 이 항목은 이것을 함수열에 대해서만 진술합니다. 열에는 번호가 있어서 "조건을 만족하는 가장 작은 번호"로 항을 정할 수 있습니다.

## 증명

"족 (n)"은 [[locally-bounded-family|국소 유계인 함수족]], "조밀 (n)"은 [[convergence-on-a-dense-set|조밀한 집합에서의 수렴]], "국소 (n)"은 [[locally-uniform-convergence|국소적으로 고른 수렴]]의 번호입니다.

:::idea
(1)은 $G$의 유리점을 전사 하나로 늘어놓고, 그 점마다의 유계인 복소수열에 대각선 논법을 써서 모든 유리점에서 수렴하는 부분수열을 만든다. (2)는 $B(a, r_0/k)$에서 절댓값이 $k$보다 커지는 가장 작은 번호를 차례로 늘어놓는다. (3)은 수렴하지 않는 점이 있으면 거기서 $f$와 멀리 떨어진 항만 늘어놓은 부분수열에 (1)을 쓴다.
:::

:::hint
(2)에서 $a$ 둘레에서 열이 유계가 아니라고 합시다. 처음 $m$개의 함수는 $a$에서 연속이므로 $a$ 둘레의 작은 원판에서 한꺼번에 유계입니다. 그러면 절댓값이 큰 항의 번호는 $m$보다 커야 합니다.
:::

:::proof
**1의 (i)의 증명.** $(f_n)$이 국소 유계라 하자. $G = \emptyset$이면 모든 $f_n$은 빈 함수이고, $(f_n)$ 자신이 빈 함수로 국소적으로 고르게 수렴한다(점이 없으므로 조건은 공허하게 참이다). $G \ne \emptyset$이라 하자.

(가) *유리점.* 실수부와 허수부가 모두 유리수인 $G$의 점 전체의 집합을 $D$라 하자. $D$는 $G$에서 조밀하다. 실제로 $a \in G$이고 $\delta > 0$이라 하자. $G$가 열린집합이므로 $0 < \delta' \le \delta$이고 $B(a, \delta') \subseteq G$인 실수 $\delta'$이 있다. [[rationals-are-dense|유리수의 조밀성]]의 (2)에 의해 $\operatorname{Re} a < p < \operatorname{Re} a + \delta'/2$이고 $\operatorname{Im} a < q < \operatorname{Im} a + \delta'/2$인 유리수 $p$, $q$가 있다. $u = p + qi$로 두면 [[modulus-of-complex-number]]의 (6)에 의해
$$
\begin{aligned}
|u - a| &\le |p - \operatorname{Re} a| + |q - \operatorname{Im} a| \\
&< \delta'
\end{aligned}
$$
이므로 $u \in B(a, \delta') \subseteq G$이다. 따라서 $u \in D \cap B(a, \delta)$이다. $G \ne \emptyset$이므로 $D \ne \emptyset$이다.

(나) *유리점을 늘어놓기.* [[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (6)의 전사 $\mathbb{N} \to \mathbb{Q} \times \mathbb{Q}$의 $k$에서의 값을 $(p_k, q_k)$라 하고 $u_k = p_k + q_k i$로 두자. $D \ne \emptyset$이고 이 함수는 전사이므로 $u_m \in D$인 자연수 $m$이 있다. 그런 $m$ 가운데 가장 작은 것을 $m_0$이라 하자([[well-ordering-principle|정렬 원리]]의 (2)). 자연수 $k$마다
$$
d_k = \begin{cases} u_k & (u_k \in D) \\ u_{m_0} & (u_k \notin D) \end{cases}
$$
로 정한다. $d_k$는 모두 $D$의 점이다. $D$의 점은 모두 어떤 $k$에서 $u_k$이고 이때 $d_k = u_k$이므로 $D = \{d_k : k \in \mathbb{N}\}$이다.

(다) *대각선.* 자연수 $k$마다 $n$번째 항이 $f_n(d_k)$인 복소수열을 $\alpha_k$라 하자. $\alpha_k$는 $k$에 대한 식으로 정해진다. $(f_n)$이 국소 유계이므로 $d_k$를 품는 어떤 열린 공 위에서 모든 $|f_n|$이 한 실수 이하이고, 특히 $\alpha_k$는 유계인 복소수열이다. 따라서 [[weakly-convergent-subsequence|유계 수열의 약하게 수렴하는 부분수열]]의 (2)를 $\mathbb{K} = \mathbb{C}$로 쓰면, 첨자열 $r$이 있어 모든 자연수 $k$에서 $\alpha_k \circ r$이 수렴한다. 곧 $D$의 모든 점 $u$에서 $j$번째 항이 $f_{r(j)}(u)$인 복소수열이 수렴한다.

(라) *결론.* 족 (5)의 (i)에 의해 부분수열 $(f_{r(j)})$는 국소 유계이다. (가)와 (다)에 의해 조밀 (1)의 가정이 성립하므로, $(f_{r(j)})$는 어떤 정칙함수 $G \to \mathbb{C}$로 국소적으로 고르게 수렴한다.

**1의 (ii)의 증명.** $(f_n)$의 모든 항이 $\mathcal{F}$의 원소라 하자. 족 (5)의 (i)에 의해 $(f_n)$은 국소 유계이므로, (i)에 의해 국소적으로 고르게 수렴하는 부분수열을 갖는다. $\mathcal{F} = \emptyset$이면 그런 함수열이 없으므로 조건은 공허하게 참이다.

**2의 (i)의 증명.** $(f_n)$이 국소 유계가 아니라고 하자. 그러면 다음을 만족하는 $a \in G$가 있다. $B(a, r) \subseteq G$인 모든 실수 $r > 0$과 모든 실수 $M$에 대하여, $|f_n(z)| > M$인 자연수 $n$과 $z \in B(a, r)$가 있다. 이런 $a$ 하나와 $B(a, r_0) \subseteq G$인 실수 $r_0 > 0$ 하나를 정해 두자. 자연수 $k$에 대하여, $|f_n(z)| > k$인 $z \in B(a, r_0/k)$가 있는 자연수 $n$ 전체의 집합을 $A_k$라 하자.

(가) *모든 자연수 $k$, $m$에 대하여 $n > m$인 $n \in A_k$가 있다.* 먼저 자연수 $m$에 대한 귀납으로, $0 < r \le r_0/k$인 실수 $r$과 실수 $M$이 있어 $j \le m$인 모든 자연수 $j$와 $B(a, r)$의 모든 $z$에서 $|f_j(z)| \le M$임을 보인다. 정칙함수는 연속이므로([[complex-derivative|복소 미분]]의 (3)) $f_j$마다 $B(a, r_j') \subseteq G$이고 $B(a, r_j')$에서 $|f_j| \le |f_j(a)| + 1$인 실수 $r_j' > 0$이 있다([[continuity-of-complex-operations|복소수 연산의 연속]]의 (6)의 (i)). $m = 1$이면 $r = \min\{r_1', r_0/k\}$, $M = |f_1(a)| + 1$이 된다. $m$에서 $r$과 $M$이 되면, $m + 1$에서는 $\min\{r, r_{m+1}'\}$과 $\max\{M, |f_{m+1}(a)| + 1\}$이 된다.

이제 $k$와 $m$에 대한 $r$과 $M$을 잡고 $M' = \max\{M, k\}$로 두자. $a$의 성질에 의해 $|f_n(z)| > M'$인 $n$과 $z \in B(a, r)$가 있다. $|f_n(z)| > M$이므로 $n > m$이다. $z \in B(a, r_0/k)$이고 $|f_n(z)| > k$이므로 $n \in A_k$이다.

(나) *부분수열.* (가)와 [[well-ordering-principle|정렬 원리]]의 (2)에 의해
$$
\begin{aligned}
n_1 &= \min A_1, \\
n_{k+1} &= \min\{n \in A_{k+1} : n > n_k\}
\end{aligned}
$$
으로 재귀적으로 정한 함수가 있고, [[recursion-theorem|재귀 정리]]의 (4)에 의해 $(n_k)$는 첨자열이다. 모든 자연수 $k$에서 $n_k \in A_k$이다.

(다) *$(f_{n_k})$의 어떤 부분수열도 국소적으로 고르게 수렴하지 않는다.* 첨자열 $(k_j)$로 얻은 부분수열 $(f_{n_{k_j}})_j$가 국소적으로 고르게 수렴한다고 하자. 족 (4)에 의해 이 부분수열은 국소 유계이므로, 실수 $\rho > 0$과 실수 $M$이 있어 모든 자연수 $j$와 $B(a, \rho)$의 모든 $z$에서 $|f_{n_{k_j}}(z)| \le M$이다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $j > M$이고 $j > r_0/\rho$인 자연수 $j$가 있다. [[subsequence|부분수열]]의 (1)에 의해 $k_j \ge j$이므로 $r_0/k_j < \rho$이다. $n_{k_j} \in A_{k_j}$이므로 어떤 $z \in B(a, r_0/k_j) \subseteq B(a, \rho)$에서 $|f_{n_{k_j}}(z)| > k_j \ge j > M$이다. 이것은 모순이다.

**2의 (ii)의 증명.** (a)이면 족의 정의에 의해 $\{f_n : n \in \mathbb{N}\}$이 국소 유계이므로 (1)의 (ii)에 의해 (b)이다. (b)이면, $(f_n)$의 부분수열은 모든 항이 $\{f_n : n \in \mathbb{N}\}$의 원소인 함수열이므로 (c)이다. (c)이면 (i)에 의해 (a)이다.

**3의 증명.** 조밀 (2)에 의해 $(f_n)$이 $f$로 점별 수렴함을 보이면 된다. $(f_n)$이 $f$로 점별 수렴하지 않는다고 하자. 그러면 $z_0 \in G$와 실수 $\varepsilon > 0$이 있어, 모든 자연수 $m$에 대하여 $n > m$이고 $|f_n(z_0) - f(z_0)| \ge \varepsilon$인 자연수 $n$이 있다([[convergence-of-complex-sequences|복소수열의 수렴]]의 (1)). $A = \{n \in \mathbb{N} : |f_n(z_0) - f(z_0)| \ge \varepsilon\}$으로 두고, $n_1 = \min A$, $n_{k+1} = \min\{n \in A : n > n_k\}$로 재귀적으로 정하면 (2)의 (i)의 (나)와 같은 까닭으로 $(n_k)$는 첨자열이다.

부분수열 $(f_{n_k})$는 족 (5)의 (i)에 의해 국소 유계이다. (1)의 (i)에 의해 $(f_{n_k})$의 부분수열로서 어떤 정칙함수 $g$로 국소적으로 고르게 수렴하는 것이 있다. 이것은 $(f_n)$의 부분수열이기도 하므로(첨자열의 합성은 첨자열이다) 가정에 의해 $g = f$이다. 국소 (1)에 의해 $z_0$에서 이 부분수열의 값은 $f(z_0)$으로 수렴한다. 그러나 그 모든 항은 $f(z_0)$에서 $\varepsilon$ 이상 떨어져 있다. 이것은 모순이다.
:::

## 예시와 반례

:::example[부분수열마다 극한이 다른 열]
$G = \mathbb{C}$에서 $f_n(z) = i^n z$로 정합시다. $|f_n(z)| = |z|$이므로 $B(a, 1)$에서 모든 $|f_n|$이 $|a| + 1$ 이하이고, 이 열은 국소 유계입니다. $i^4 = 1$이므로([[power-of-a-complex-number]]의 (6)) 번호가 $4k$인 항만 모은 부분수열은 모든 항이 $z$이고, $4k + 1$인 항만 모으면 $iz$, $4k + 2$이면 $-z$, $4k + 3$이면 $-iz$입니다. 네 부분수열이 모두 국소적으로 고르게 수렴하지만 극한이 서로 다릅니다. 열 전체는 $z \ne 0$인 어느 점에서도 수렴하지 않습니다. (3)의 가정이 성립하지 않는 것입니다.
:::

:::example[극한이 함수족에 들지 않는 정규족]
$G = \mathbb{C}$에서 $\mathcal{F} = \{f_n : n \in \mathbb{N}\}$, $f_n(z) = z/n$으로 정합시다. $B(a, 1)$에서 $|f_n(z)| \le |a| + 1$이므로 $\mathcal{F}$는 국소 유계이고 (1)의 (ii)에 의해 정규족입니다. $(f_n)$은 값이 $0$인 상수함수로 국소적으로 고르게 수렴하는데, 이 함수는 $\mathcal{F}$의 원소가 아닙니다.
:::

:::counterexample[정칙이 아닌 연속함수의 열]
$G = \mathbb{C}$에서 $g_n(z) = \min\{1, n|z|\}$로 정한 (실수값을 $\iota$로 옮긴) 함수의 열을 봅시다. $0 \le g_n(z) \le 1$이므로 국소 유계이고 $g_n$은 연속입니다. $g_n(0) = 0$이고, $z \ne 0$이면 $n \ge 1/|z|$인 모든 $n$에서 $g_n(z) = 1$입니다. 그래서 모든 부분수열은 $0$에서 $0$이고 다른 점에서 $1$인 함수로 점별 수렴합니다. 어떤 부분수열이 국소적으로 고르게 수렴한다면 그 극한은 이 함수이고, [[locally-uniform-convergence|국소적으로 고른 수렴]]의 (3)에 의해 연속이어야 합니다. 이 함수는 $0$에서 연속이 아니므로 그런 부분수열은 없습니다. (1)의 (i)에서 정칙이라는 가정을 연속으로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[정칙함수열 $(f_n)$에 국소적으로 고르게 수렴하는 부분수열이 하나라도 있으면 $(f_n)$은 국소 유계인가?]
그렇지 않습니다. $G = \mathbb{C}$에서 $n$이 홀수이면 $f_n$을 영함수로, $n$이 짝수이면 값이 $n$인 상수함수로 정합시다. 홀수 번호만 모은 부분수열은 영함수로 고르게 수렴하지만 $(f_n)$은 어느 점에서도 유계가 아닙니다. (2)의 (ii)의 (c)는 모든 부분수열에 대한 조건입니다. 이 열에서 짝수 번호만 모은 부분수열은 수렴하는 부분수열을 갖지 않습니다.
:::

:::check[(3)에서 $(f_n)$이 국소 유계라는 가정을 뺄 수 있는가?]
뺄 수 없습니다. 바로 앞 질문의 열에서, 짝수 번호의 항이 끝없이 나오는 부분수열은 어느 점에서도 유계가 아니므로 수렴하지 않습니다. 그래서 국소적으로 고르게 수렴하는 부분수열은 어떤 번호부터 모든 항이 영함수이고 극한은 언제나 영함수입니다. 그러나 열 전체는 어느 점에서도 수렴하지 않습니다.
:::
