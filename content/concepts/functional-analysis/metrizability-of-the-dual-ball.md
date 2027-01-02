---
title: 쌍대 단위 공의 거리와 부분수열
title_en: Metrizability of the Dual Ball and Weakly Convergent Subsequences
aliases: [쌍대 단위 공의 거리화, 약*수렴하는 부분수열, 수열 꼴의 바나흐–알라오글루 정리, 반사적인 공간의 약하게 수렴하는 부분수열, 쌍대공간이 가분이면 가분, metrizability of the dual unit ball, sequential Banach–Alaoglu theorem, weakly convergent subsequence in a reflexive space, separable dual]
kind: theorem
field: functional-analysis
msc: ["46B10", "46B26", "54E35"]
level: grad
summary: 가분 노름공간의 쌍대공간에서는 유계집합의 약*위상이 거리 하나로 주어지고, 유계 수열은 약*수렴하는 부분수열을 갖는다. 그래서 쌍대공간이 가분인 반사적인 공간의 유계 수열은 약하게 수렴하는 부분수열을 갖는다. 정렬 가분 공간에서는 쌍대공간이 가분이거나 쌍대 단위 공이 거리화되면 공간이 가분이다.
requires: [weak-and-weak-star-topology, locally-convex-topology, banach-alaoglu-theorem, bidual-and-reflexive-space, norm-preserving-extension-theorem, well-orderably-separable-space, separable-normed-space, normed-space, weakly-convergent-subsequence, uniform-boundedness-principle, subspace-topology, topology-examples, well-ordering-principle, self-pairing-set, operations-on-countable-sets, dense-subset, bounded-linear-operator, duals-of-lp-spaces, finitely-supported-and-null-functions, subsequence, countably-infinite-set, lp-space-on-a-set]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.3절 Theorem 3.8 과 그 앞의 글, Exercise 3.10 의 (i) (p.63); 3.4.2.3 Banach-Alaoglu theorem: the sequential form, Theorem 3.11 과 증명 (pp.69–70)"
    checked: original
    note: "Theorem 3.11 은 가분 바나흐 공간의 쌍대공간의 단위 공의 수열이 약*수렴하는 부분수열을 갖는다는 정리이고((2)), 대각선 논법으로 증명한다. Theorem 3.8 은 쌍대공간이 가분이면 공간이 가분이라는 정리이다((3)). Theorem 3.8 의 증명은 범함수마다 노름의 반 이상의 값을 주는 단위벡터를 하나씩 고른다. 이 항목은 그 벡터를 정렬된 조밀한 집합에서 가장 작은 것으로 정한다. Exercise 3.10 의 (i)과 Theorem 3.8 앞의 글은 반례 '공간이 가분이어도 쌍대공간은 가분이 아닐 수 있다'와 같은 대상이다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "Analysis/Normed/Module/WeakDual.lean:345 (metrizable_of_isCompact)"
    checked: original
    note: "가분 노름공간의 쌍대공간의 약*콤팩트 집합이 거리화된다는 형식 증명이다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2절, Proposition 2.0.1 의 (2), (3) (p.3)과 증명 (2), (3) (p.4); 6절 6.1.5 (pp.28–29)"
    checked: original
    note: "가분 바나흐 공간의 쌍대공간의 닫힌 단위 공이 약*위상에서 콤팩트이고, 조밀한 열에서의 값의 차에 2의 거듭제곱의 역수를 곱해 더한 거리로 거리화된다는 것을 적는다((1)). 6.1.5 는 그것을 분리 정리의 증명에 쓴다."
  - ref: acosta-babb-exploring-convexity
    loc: "Example 18 과 Definition 19 뒤의 글 (p.8), Theorem 27 (p.10)"
    checked: original
    note: "공간에 가산 조밀 부분집합이 있으면 그 공간의 단위 공의 약위상이 거리화되고 쌍대공간의 유계집합이 점렬콤팩트라고 증명 없이 적는다. 뒤의 것이 (2)에 해당한다. p.8 은 지수가 1 보다 크고 유한한 L^p 의 유계 수열이 약하게 수렴하는 부분수열을 갖는다고 적는다((4)). Example 18 의 수열은 예시 'ℓ² 의 단위 공'의 수열과 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
쌍대공간 $X'$은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 약\*위상, 약하게 수렴한다는 말과 약\*수렴한다는 말은 [[weak-and-weak-star-topology|약위상과 약\*위상]], 반사적이라는 말은 [[bidual-and-reflexive-space|두 번 쌍대공간과 반사적인 노름공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]], 가분은 [[separable-normed-space|가분 거리공간과 가분 노름공간]], 첨자열은 [[subsequence|부분수열]]의 것이다. $X$는 $\mathbb{K}$ 위의 [[normed-space|노름공간]]이고 $B_{X'} = \{\varphi \in X' : \lVert \varphi \rVert_{\mathrm{op}} \le 1\}$이다. 다음이 성립한다.

1. (유계집합의 거리) $(x_n)$이 $X$의 수열이고 $\operatorname{span}_{\mathbb{K}} \{x_n : n \in \mathbb{N}\}$이 $X$에서 조밀하면
   $$
   \begin{aligned}
   &d(\varphi, \psi) = \sum_{n=1}^{\infty} 2^{-n} m_n, \\
   &m_n = \min\{1, |(\varphi - \psi)(x_n)|\}
   \end{aligned}
   $$
   는 $X'$ 위의 거리이고, $X'$의 모든 유계집합 $E$에서 $d$의 거리위상과 약\*위상은 같은 부분공간 위상을 준다. 특히 $X$가 가분이면 $B_{X'}$의 약\*위상은 거리 하나가 주는 콤팩트 위상이다.
2. (약\*수렴하는 부분수열) $X$가 가분이면 $X'$의 모든 유계 수열 $(\varphi_n)$은 약\*수렴하는 부분수열을 갖는다. $X$의 조밀한 수열 하나를 정해 두면 그 첨자열은 $(\varphi_n)$으로 정해진다. 모든 $n$에서 $\lVert \varphi_n \rVert_{\mathrm{op}} \le B$이면 극한의 노름도 $B$ 이하이다.
3. (쌍대공간이 가분인 경우) $X$가 정렬 가분이고 $X'$이 가분이면 $X$는 가분이다.
4. (약하게 수렴하는 부분수열) $X$가 반사적이고 $X'$이 가분이면 $X$의 모든 유계 수열 $(x_n)$은 약하게 수렴하는 부분수열을 갖는다. $X'$의 조밀한 수열 하나를 정해 두면 그 첨자열은 $(x_n)$으로 정해진다. 모든 $n$에서 $\lVert x_n \rVert_X \le B$이면 극한의 노름도 $B$ 이하이다.
5. (거리화의 역) $X$가 정렬 가분이고 $B_{X'}$의 약\*위상이 어떤 거리의 거리위상이면 $X$는 가분이다.
:::

:::english
The dual $X'$, the weak-star topology, weak and weak-star convergence, reflexivity, well-orderable separability, separability and index sequences are as in their entries. $X$ is a normed space over $\mathbb{K}$ and $B_{X'} = \{\varphi \in X' : \lVert \varphi \rVert_{\mathrm{op}} \le 1\}$. The following hold.

1. (A metric on bounded sets) If $(x_n)$ is a sequence in $X$ and $\operatorname{span}_{\mathbb{K}} \{x_n : n \in \mathbb{N}\}$ is dense in $X$, then
   $$
   \begin{aligned}
   &d(\varphi, \psi) = \sum_{n=1}^{\infty} 2^{-n} m_n, \\
   &m_n = \min\{1, |(\varphi - \psi)(x_n)|\}
   \end{aligned}
   $$
   is a metric on $X'$, and on every bounded subset $E$ of $X'$ the topology of $d$ and the weak-star topology give the same subspace topology. In particular, if $X$ is separable, the weak-star topology of $B_{X'}$ is the compact topology of a single metric.
2. (Weak-star convergent subsequences) If $X$ is separable, every bounded sequence $(\varphi_n)$ in $X'$ has a weak-star convergent subsequence. Once a dense sequence in $X$ is fixed, the index sequence is determined by $(\varphi_n)$. If $\lVert \varphi_n \rVert_{\mathrm{op}} \le B$ for all $n$, the norm of the limit is at most $B$.
3. (Separable duals) If $X$ is well-orderably separable and $X'$ is separable, then $X$ is separable.
4. (Weakly convergent subsequences) If $X$ is reflexive and $X'$ is separable, every bounded sequence $(x_n)$ in $X$ has a weakly convergent subsequence. Once a dense sequence in $X'$ is fixed, the index sequence is determined by $(x_n)$. If $\lVert x_n \rVert_X \le B$ for all $n$, the norm of the limit is at most $B$.
5. (A converse to metrizability) If $X$ is well-orderably separable and the weak-star topology of $B_{X'}$ is the topology of some metric, then $X$ is separable.
:::

## 직관

약\*위상은 벡터 하나하나를 시험 문제로 삼아 범함수를 비교합니다. 문제가 너무 많으면 점수를 하나로 합칠 수 없습니다. 그러나 가분이면 문제를 $x_1, x_2, \dots$로 줄 세울 수 있습니다. 뒤로 갈수록 배점을 반으로 줄여 모두 더하면 두 범함수의 차이를 수 하나로 나타냅니다. 이것이 (1)의 거리입니다.

유계라는 조건은 줄 세운 문제만으로 충분하다는 것을 보장합니다. 노름이 한꺼번에 유계인 범함수들은 가까운 벡터에서 가까운 값을 가지므로, 조밀하게 있는 문제의 답을 알면 나머지 답도 거의 압니다.

거리가 있으면 콤팩트성을 수열로 쓸 수 있습니다. (2)와 (4)는 방정식이나 최소화 문제의 근사해에서 극한을 꺼낼 때 쓰는 꼴입니다. 근사해의 크기만 유계이면 부분수열의 극한이 생깁니다. 수렴은 약한 뜻이므로 극한이 정말 해인지는 따로 살펴야 합니다.

(4)는 (2)에서 바로 나옵니다. 반사적인 공간의 벡터는 $X'$ 위의 범함수이기도 하기 때문입니다.

## 증명

:::idea
(1)은 반노름 $|\varphi(x_n)|$이 가산 개뿐이라는 데서 나온다. (2)는 대각선으로 첨자를 고르고 유계성으로 모든 벡터에 넓힌다. (3)과 (5)는 가산 개의 벡터에서 $0$인 범함수가 영사상뿐임을 보인다.
:::

:::hint
(5)에서 거리의 공 $\{\varphi : \rho(\varphi, o) < 1/n\}$ 안에는 유한 개의 벡터로 정한 약\*기본 근방이 들어간다. $n$마다 나온 벡터를 모두 모으면 무엇을 알 수 있는가?
:::

:::proof
**(1).** $p_n(\varphi) = |\varphi(x_n)|$은 $X'$ 위의 반노름이다. 모든 $n$에서 $\varphi(x_n) = 0$이면 $\varphi$는 조밀한 부분공간에서 $0$이고 연속이므로 영사상이다. 곧 $\{p_n : n \in \mathbb{N}\}$은 점을 가른다. [[locally-convex-topology|반노름이 정하는 위상]]의 (6)에 의해 $d$는 거리이고 그 위상은 $x_n$에서의 값 매기기들이 정하는 위상이다. 약위상과 약\*위상의 (8)의 (i)에 의해 유계집합에서 이것은 약\*위상과 같은 부분공간 위상을 준다. $X$가 가분이면 조밀한 수열을 $(x_n)$으로 쓰고, $B_{X'}$이 약\*콤팩트라는 것은 [[banach-alaoglu-theorem|바나흐–알라오글루 정리]]의 (1)과 (5)이다.

**(2).** $(x_k)$를 정해 둔 조밀한 수열이라 하고, $n$번째 항이 $\varphi_n(x_k)$인 스칼라의 수열을 $\alpha_k$라 하자. $|\varphi_n(x_k)| \le B\,\lVert x_k \rVert_X$이므로 $\alpha_k$는 유계이다. [[weakly-convergent-subsequence|유계 수열의 약하게 수렴하는 부분수열]]의 (2)에 의해, 주어진 수열들로 정해지는 첨자열 $r$가 있어 모든 $k$에서 $(\varphi_{r(j)}(x_k))$가 수렴한다. [[uniform-boundedness-principle|고른 유계 원리]]의 (5)에 의해 모든 $x \in X$에서 $(\varphi_{r(j)}(x))$가 수렴하고, 극한을 $\varphi(x)$라 하면 $\varphi \in X'$이며 $\lVert \varphi \rVert_{\mathrm{op}} \le B$이다. 곧 $(\varphi_{r(j)})$는 $\varphi$로 약\*수렴한다.

**(3).** $(D, \preceq)$를 $X$의 정렬된 조밀한 집합, $(\varphi_n)$을 $X'$의 조밀한 수열이라 하자. $\varphi_n$이 영사상이 아니면 $|\varphi_n(x)| > \tfrac{1}{2} \lVert \varphi_n \rVert_{\mathrm{op}}$이고 $\lVert x \rVert_X < 1$인 $x$가 있고, 그런 $x$ 전체는 열린집합이므로 $D$의 원소를 포함한다. 그 가운데 가장 작은 것을 $d_n$이라 하고, $\varphi_n$이 영사상이면 $d_n = 0_X$라 하자. 모든 $n$에서 $|\varphi_n(d_n)| \ge \tfrac{1}{2}\lVert \varphi_n \rVert_{\mathrm{op}}$이고 $\lVert d_n \rVert_X \le 1$이다.

$\varphi \in X'$이 모든 $d_n$에서 $0$이라 하자. 그러면
$$
\begin{aligned}
\tfrac{1}{2}\lVert \varphi_n \rVert_{\mathrm{op}} &\le |\varphi_n(d_n)| \\
&= |(\varphi_n - \varphi)(d_n)| \\
&\le \lVert \varphi_n - \varphi \rVert_{\mathrm{op}}
\end{aligned}
$$
이므로 $\lVert \varphi \rVert_{\mathrm{op}} \le 3 \lVert \varphi_n - \varphi \rVert_{\mathrm{op}}$이다. $(\varphi_n)$이 조밀하므로 $\varphi$는 영사상이다. 노름을 지키는 연장과 쌍대공간의 (4)의 (iii)에 의해 $d_n$들이 생성하는 부분공간은 조밀하고, 가분 거리공간과 가분 노름공간의 (7)에 의해 $X$는 가분이다.

**(4).** $J_X x_n \in X'' = (X')'$이고 $\lVert J_X x_n \rVert_{\mathrm{op}} \le B$이다. 가분인 $X'$에 (2)를 쓰면 $(J_X x_{r(j)})$가 약\*수렴하는 $\omega \in X''$이 있고 $\lVert \omega \rVert_{\mathrm{op}} \le B$이다. $X$가 반사적이므로 $\omega = J_X x$인 $x \in X$가 있고 $\lVert x \rVert_X = \lVert \omega \rVert_{\mathrm{op}} \le B$이다. 모든 $\varphi \in X'$에서 $\varphi(x_{r(j)}) = (J_X x_{r(j)})(\varphi)$는 $\omega(\varphi) = \varphi(x)$로 수렴한다.

**(5).** $\rho$를 $B_{X'}$의 약\*위상을 주는 거리라 하고 $(D, \preceq)$를 $X$의 정렬된 조밀한 집합이라 하자. $n$을 정하자. $\{\varphi \in B_{X'} : \rho(\varphi, o) < 1/n\}$은 $o$를 원소로 갖는 $B_{X'}$의 열린집합이다. 약위상과 약\*위상의 (8)의 (i)에 의해 $B_{X'}$의 약\*위상은 $D$에서의 값 매기기들이 정하는 위상이므로, $D$의 유한열 $(d_1, \dots, d_m)$과 자연수 $l$이 있어
$$
\begin{aligned}
&\varphi \in B_{X'}, \ \text{모든 } i \text{에서 } |\varphi(d_i)| < \tfrac{1}{l} \\
&\quad \text{이면 } \rho(\varphi, o) < \tfrac{1}{n}
\end{aligned}
$$
이다. 이런 유한열들 가운데, 정렬 가분 공간의 (4)에 의해 정렬되는 $D^{<\omega}$에서 가장 작은 것을 $s_n$이라 하자. 정렬은 처음에 하나 정해 둔다.

모든 $s_n$의 항 전체의 집합을 $S$라 하자. $S$의 원소는 자연수의 순서쌍 $(n, i)$로 번호가 붙으므로 $S = \emptyset$이거나 $S$를 값으로 갖는 수열이 있다. $\varphi \in B_{X'}$이 $S$에서 $0$이면 모든 $n$에서 $\rho(\varphi, o) < 1/n$이므로 $\varphi = o$이다. 양수배를 하면 $S$에서 $0$인 $\varphi \in X'$은 영사상뿐이다. 노름을 지키는 연장과 쌍대공간의 (4)의 (iii)에 의해 $\operatorname{span}_{\mathbb{K}} S$는 조밀하고, $S \ne \emptyset$이면 가분 거리공간과 가분 노름공간의 (7)에 의해, $S = \emptyset$이면 $X = \{0_X\}$이므로 $X$는 가분이다.
:::

## 예시와 반례

:::example[ℓ² 의 단위 공]
$X = \ell^2(\mathbb{N})$이면 $X$와 $X'$이 모두 가분이고 $X$는 반사적입니다. (4)는 유계 수열에서 모든 좌표가 수렴하는 부분수열을 고를 수 있고, 그 부분수열이 약하게 수렴한다는 말입니다. 수열 $e_n$은 그 자신이 $0$으로 약하게 수렴하고, 노름으로 수렴하는 부분수열은 없습니다.
:::

:::counterexample[쌍대공간 전체의 거리]
$X = \mathrm{c}_{00}(\mathbb{N})$에 $\ell^\infty$의 노름을 주고 $x_n = e_n$으로 두면 $X$의 원소가 모두 $e_n$들의 일차결합이므로 (1)의 거리 $d$가 $X'$ 전체에서도 약\*위상을 줍니다. $\mathrm{c}_0(\mathbb{N})$에서 같은 $x_n$을 쓰면 그렇지 않습니다. $\varphi_n(x) = n\,x(n)$이 $d$로는 $0$에 수렴하지만 $x(n) = 1/\sqrt{n}$에서 $\varphi_n(x) = \sqrt{n}$이므로 약\*수렴하지 않습니다. (1)에서 유계집합으로 줄인 까닭입니다.
:::

:::counterexample[반사적이지 않은 공간]
$X = \mathrm{c}_0(\mathbb{N})$이면 $X' = \ell^1(\mathbb{N})$은 가분이지만 $X$는 반사적이지 않습니다. 처음 $n$개의 항이 $1$이고 나머지가 $0$인 $x_n$은 노름이 $1$입니다. 부분수열이 $x$로 약하게 수렴하면 좌표를 보아 $x(k) = 1$이 모든 $k$에서 성립해야 하지만 그런 $x$는 $\mathrm{c}_0(\mathbb{N})$에 없습니다.
:::

:::counterexample[공간이 가분이어도 쌍대공간은 가분이 아닐 수 있다]
$X = \ell^1(\mathbb{N})$은 가분이지만 $X' = \ell^\infty(\mathbb{N})$은 가분이 아닙니다. 값이 $0$과 $1$뿐인 서로 다른 두 수열의 거리가 $1$인데, 그런 수열을 모두 늘어놓을 수는 없기 때문입니다. (3)의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[(2)에서 모든 유계 수열에 첨자열을 하나씩 정해 줄 수 있다는 것이 왜 쓸모 있는가?]
수열이 여러 개 주어졌을 때 부분수열을 하나하나 고를 필요가 없기 때문입니다. 규칙이 정해져 있으므로 수열마다 부분수열을 주는 함수가 있습니다.
:::

:::check[$X$가 무한차원이면 $X'$ 전체에서 (1)의 거리 $d$로 잰 공은 노름으로 유계일 수 있는가?]
없습니다. $d$의 공은 유한 개의 $x_n$에서의 값으로 정한 기본 근방을 품습니다. $X'$은 무한차원이므로 그 기본 근방은 직선을 품습니다.
:::
