---
title: 0 으로 가는 수열의 공간은 유계 수열의 공간에서 보완되지 않는다
title_en: The Space of Null Sequences Is Not Complemented in the Space of Bounded Sequences
aliases: [c₀ 는 ℓ^∞ 에서 보완되지 않는다, 필립스–소브치크 정리, 거의 서로소인 집합족, Phillips–Sobczyk theorem, almost disjoint family]
kind: theorem
field: functional-analysis
msc: ["46B20", "46B25", "46B45", "03E05"]
level: grad
summary: 유계 수열의 공간 안에서 0 으로 가는 수열의 부분공간은 어떤 유계 사영의 상도 아니다. 두 개씩의 교집합이 유한한 무한집합을 비가산 개 만들고, 0 으로 가는 수열에서 값이 0 인 작용소는 그 가운데 가산 개의 지시함수만 0 이 아닌 곳으로 보낸다는 것을 보여 증명한다. 아무 가정도 쓰지 않는다.
requires: [complemented-subspace, normed-space, lp-space-on-a-set, finitely-supported-and-null-functions, space-of-bounded-operators, linear-maps-over-a-field, norm-preserving-extension-theorem, reals-and-power-set-of-naturals, countably-infinite-set, operations-on-countable-sets, finite-set, well-orderably-separable-space]
proof: full
sources:
  - ref: waterstraat-fredholm-operators
    loc: "1.1절, Definition 1.1.7 바로 뒤의 문단 (p.8)"
    checked: original
    note: "닫힌 부분공간이지만 보완되지 않는 예로 이 쌍을 드는 진술의 근거이다. 출처는 증명을 적지 않는다. 이 항목의 증명은 거의 서로소인 집합족을 쓰는 널리 알려진 길이고, 집합족을 이진법의 식으로 적어 고르는 일이 없게 했다."
  - ref: karagila-zornian-functional-analysis
    loc: "3.2절, Theorem 31 의 증명 (pp.15–16)"
    checked: original
    note: "유한집합에서 영인 유한 가법적 확률측도를 다루면서, 두 집합의 교집합이 늘 유한한 비가산 집합족을 만들고 값이 $1/k$보다 큰 집합의 개수를 세어 모순을 얻는다. (1)과 (2)의 (i)과 같은 발상이다. 출처의 집합족은 다른 방법으로 만든 것이고, 그 결론은 베어 성질에 대한 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$는 [[normed-space|노름공간]]의 것이다. $\ell^\infty(\mathbb{N})$과 그 노름은 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]], $\mathrm{c}_0(\mathbb{N})$은 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 것이고 노름은 모두 상한의 노름 $\lVert \cdot \rVert_\infty$이다. 쌍대공간 $X'$은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], $\mathscr{L}(X, Y)$는 [[space-of-bounded-operators|유계 작용소의 공간]], 핵은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 보완되는 부분공간과 닫힌 여공간은 [[complemented-subspace|보완되는 부분공간]], 가산과 비가산은 [[countably-infinite-set|가산 무한 집합]], 유한집합과 원소의 개수는 [[finite-set|유한집합]]의 것이다. $A \subseteq \mathbb{N}$에 대하여 $A$의 점에서 $1$이고 다른 점에서 $0$인 수열을 $1_A \in \ell^\infty(\mathbb{N})$이라 한다. $0$과 $1$의 수열 전체의 집합을 $\{0, 1\}^{\mathbb{N}}$이라 한다.

**집합족.** $b \in \{0, 1\}^{\mathbb{N}}$에 대하여 수열 $a_b$를 $a_b(1) = 2 + b(1)$, $a_b(n + 1) = 2a_b(n) + b(n + 1)$로 정하고
$$
A_b = \{a_b(n) : n \in \mathbb{N}\} \subseteq \mathbb{N}
$$
이라 하자. $a_b(n)$은 이진법으로 $1$ 뒤에 $b(1), \dots, b(n)$을 이어 적은 수이다.

다음이 성립한다.

1. (거의 서로소) $b \in \{0, 1\}^{\mathbb{N}}$이면 $A_b$는 무한집합이다. $b, b' \in \{0, 1\}^{\mathbb{N}}$이 서로 다르고 $k$가 $b(k) \ne b'(k)$인 가장 작은 자연수이면 $A_b \cap A_{b'} = \{a_b(n) : 1 \le n < k\}$이고, 이 집합의 원소는 $k - 1$개이다.
2. ($\mathrm{c}_0(\mathbb{N})$에서 $0$인 범함수와 작용소)
   - (i) $\varphi \in \ell^\infty(\mathbb{N})'$이 $\mathrm{c}_0(\mathbb{N})$에서 $0$이고 $m$이 자연수이면, $|\varphi(1_{A_b})| \ge 1/m$인 $b \in \{0, 1\}^{\mathbb{N}}$은 많아야 $m \lVert \varphi \rVert_{\mathrm{op}}$개이다.
   - (ii) $R \in \mathscr{L}(\ell^\infty(\mathbb{N}), \ell^\infty(\mathbb{N}))$이 $\mathrm{c}_0(\mathbb{N})$에서 $0$이면, $R 1_{A_b} \ne 0$인 $b \in \{0, 1\}^{\mathbb{N}}$ 전체의 집합은 가산이다.
3. (보완되지 않는다)
   - (i) $\operatorname{Ker} R = \mathrm{c}_0(\mathbb{N})$인 $R \in \mathscr{L}(\ell^\infty(\mathbb{N}), \ell^\infty(\mathbb{N}))$은 없다.
   - (ii) $\mathrm{c}_0(\mathbb{N})$은 $\ell^\infty(\mathbb{N})$에서 보완되지 않는다.
   - (iii) 모든 $x \in \mathrm{c}_0(\mathbb{N})$에서 $Tx = x$인 $T \in \mathscr{L}(\ell^\infty(\mathbb{N}), \mathrm{c}_0(\mathbb{N}))$은 없다.
   - (iv) $\ell^\infty(\mathbb{N})$이 [[well-orderably-separable-space|정렬 가분]]이면 $\mathrm{c}_0(\mathbb{N})$은 $\ell^\infty(\mathbb{N})$ 안에 닫힌 여공간을 갖지 않는다.

(1), (2)와 (3)의 (i)–(iii)에는 아무 가정이 없다.
:::

:::english
The scalars $\mathbb{K}$ are as in the entry on normed spaces. $\ell^\infty(\mathbb{N})$ and its norm, and $\mathrm{c}_0(\mathbb{N})$, are as in the corresponding entries, and all norms are the supremum norm $\lVert \cdot \rVert_\infty$. The dual space $X'$, $\mathscr{L}(X, Y)$, kernels, complemented subspaces and closed complements, countable and uncountable sets, finite sets and numbers of elements are as in the corresponding entries. For $A \subseteq \mathbb{N}$, let $1_A \in \ell^\infty(\mathbb{N})$ be the sequence equal to $1$ at the points of $A$ and $0$ elsewhere. Let $\{0, 1\}^{\mathbb{N}}$ be the set of all sequences of $0$ and $1$.

**The family of sets.** For $b \in \{0, 1\}^{\mathbb{N}}$ define a sequence $a_b$ by $a_b(1) = 2 + b(1)$, $a_b(n + 1) = 2a_b(n) + b(n + 1)$, and let
$$
A_b = \{a_b(n) : n \in \mathbb{N}\} \subseteq \mathbb{N}.
$$
In binary, $a_b(n)$ is the number written as $1$ followed by $b(1), \dots, b(n)$.

The following hold.

1. (Almost disjointness) If $b \in \{0, 1\}^{\mathbb{N}}$, then $A_b$ is infinite. If $b, b' \in \{0, 1\}^{\mathbb{N}}$ are distinct and $k$ is the least natural number with $b(k) \ne b'(k)$, then $A_b \cap A_{b'} = \{a_b(n) : 1 \le n < k\}$, and this set has $k - 1$ elements.
2. (Functionals and operators vanishing on $\mathrm{c}_0(\mathbb{N})$)
   - (i) If $\varphi \in \ell^\infty(\mathbb{N})'$ vanishes on $\mathrm{c}_0(\mathbb{N})$ and $m$ is a natural number, then there are at most $m \lVert \varphi \rVert_{\mathrm{op}}$ elements $b \in \{0, 1\}^{\mathbb{N}}$ with $|\varphi(1_{A_b})| \ge 1/m$.
   - (ii) If $R \in \mathscr{L}(\ell^\infty(\mathbb{N}), \ell^\infty(\mathbb{N}))$ vanishes on $\mathrm{c}_0(\mathbb{N})$, then the set of all $b \in \{0, 1\}^{\mathbb{N}}$ with $R 1_{A_b} \ne 0$ is countable.
3. (Failure of complementation)
   - (i) There is no $R \in \mathscr{L}(\ell^\infty(\mathbb{N}), \ell^\infty(\mathbb{N}))$ with $\operatorname{Ker} R = \mathrm{c}_0(\mathbb{N})$.
   - (ii) $\mathrm{c}_0(\mathbb{N})$ is not complemented in $\ell^\infty(\mathbb{N})$.
   - (iii) There is no $T \in \mathscr{L}(\ell^\infty(\mathbb{N}), \mathrm{c}_0(\mathbb{N}))$ with $Tx = x$ for every $x \in \mathrm{c}_0(\mathbb{N})$.
   - (iv) If $\ell^\infty(\mathbb{N})$ is well-orderably separable, then $\mathrm{c}_0(\mathbb{N})$ has no closed complement in $\ell^\infty(\mathbb{N})$.

There is no assumption in (1), (2) and (3)(i)–(iii).
:::

## 직관

$\mathrm{c}_0(\mathbb{N})$은 $\ell^\infty(\mathbb{N})$의 닫힌 부분공간입니다. 유계 수열 $x$에서 "$0$으로 가는 부분"을 떼어 내는 유계 사영이 있을까요? 있다면 나머지 $x - Px$는 $x$가 멀리서 어떻게 움직이는지만 담은 수열입니다. 그러면 "멀리서의 움직임"을 $\ell^\infty(\mathbb{N})$ 안의 수열 하나로, 곧 수를 가산 개 재어서 모두 적을 수 있다는 말이 됩니다.

이것이 안 되는 까닭은 멀리서의 움직임에 서로 독립인 것이 너무 많기 때문입니다. 가지가 둘씩 갈라지는 나무를 생각하고 마디마다 번호를 붙입니다. 뿌리에서 끝없이 내려가는 길마다 지나는 마디의 번호를 모은 것이 $A_b$입니다. 서로 다른 두 길은 갈라진 뒤로 다시 만나지 않으므로 교집합이 유한합니다. 길은 비가산 개입니다.

유한 개의 좌표를 무시하면 $1_{A_b}$들은 서로 겹치지 않는 함수처럼 움직입니다. 겹치지 않는 함수는 계수의 크기가 $1$이면 아무리 많이 더해도 상한의 노름이 $1$입니다. 그래서 $\mathrm{c}_0(\mathbb{N})$에서 $0$인 범함수 하나가 여러 개의 $1_{A_b}$에서 함께 큰 값을 가질 수 없습니다. 그런 범함수 하나가 볼 수 있는 길이 가산 개이고, 수열 값의 작용소는 범함수 가산 개이므로 역시 길을 가산 개만 봅니다.

## 증명

:::idea
$R$가 $\mathrm{c}_0(\mathbb{N})$에서 $0$이면 유한 개의 좌표를 바꾸어도 $Rx$가 변하지 않는다. 계수의 크기가 $1$인 $1_{A_b}$들의 일차결합은 유한 개의 좌표 밖에서 크기가 $1$ 이하이다.
:::

:::hint
$F$가 유한집합이고 $b \in F$마다 $|\alpha_b| = 1$이면, $\sum_{b \in F} \alpha_b 1_{A_b}$는 유한집합 밖에서 절댓값이 $1$ 이하이다. $\alpha_b$를 어떻게 잡으면 $\varphi$의 값이 커지는가?
:::

:::hint
(ii)에서 유한집합을 가산 개 합칠 때 늘어놓는 차례가 필요하다. $\{0, 1\}^{\mathbb{N}}$에서 $\mathbb{R}$로의 단사로 순서를 준다.
:::

:::proof
**(1).** 귀납법으로 $2^n \le a_b(n) < 2^{n+1}$이다. $n = 1$이면 $a_b(1)$은 $2$ 또는 $3$이고, $2^n \le a_b(n) \le 2^{n+1} - 1$이면 $2^{n+1} \le a_b(n + 1) \le 2^{n+2} - 1$이다. 따라서 $a_b$는 순증가하고 $A_b$는 무한집합이다.

$b \ne b'$이고 $k$가 위와 같다 하자. $n < k$이면 $a_b(n) = a_{b'}(n)$이다. 거꾸로 $a_b(n) = a_{b'}(l)$이면 위의 부등식에 의해 $n = l$이다. $n \ge 2$일 때 $b(n)$은 $a_b(n)$을 $2$로 나눈 나머지이고 $a_b(n - 1)$은 그 몫이며, $b(1) = a_b(1) - 2$이므로 $a_b(n)$은 $b(1), \dots, b(n)$을 정한다. 따라서 $a_b(n) = a_{b'}(n)$이면 $n < k$이다. 이것으로 교집합을 얻고, $a_b$가 단사이므로 원소는 $k - 1$개이다.

**(2).** (i) $F$를 말하는 $b$들로 된 유한집합이라 하고 원소의 개수를 $N$이라 하자. $N \le m \lVert \varphi \rVert_{\mathrm{op}}$를 보인다. $b \in F$마다 $|\alpha_b| = 1$이고 $\alpha_b\, \varphi(1_{A_b}) = |\varphi(1_{A_b})|$인 $\alpha_b \in \mathbb{K}$가 정확히 하나 있다. $x = \sum_{b \in F} \alpha_b 1_{A_b}$라 하고, 서로 다른 $b, b' \in F$의 $A_b \cap A_{b'}$을 모두 합친 것을 $E$라 하자. (1)에 의해 $E$는 유한집합이다. $x$의 값을 $E$의 점에서만 $0$으로 바꾼 것을 $z$라 하자. $E$ 밖의 점은 많아야 하나의 $A_b$에 드므로 $\lVert z \rVert_\infty \le 1$이다. $x - z$는 유한 개의 점 밖에서 $0$이므로 $\mathrm{c}_0(\mathbb{N})$에 들고 $\varphi(x) = \varphi(z)$이다. 따라서
$$
\begin{aligned}
\frac{N}{m} &\le \sum_{b \in F} |\varphi(1_{A_b})| \\
&= \varphi(x) = \varphi(z) \\
&\le \lVert \varphi \rVert_{\mathrm{op}}
\end{aligned}
$$
이다.

말하는 $b$ 전체의 집합을 $I$라 하자. $I$가 무한집합이거나 원소가 $m \lVert \varphi \rVert_{\mathrm{op}}$개보다 많으면, 원소를 하나씩 유한 번 골라 원소의 개수가 $m \lVert \varphi \rVert_{\mathrm{op}}$보다 큰 유한 부분집합 $F$를 만들 수 있고, 이것은 위에 어긋난다.

(ii) $n$, $m$이 자연수일 때 $x$를 $(Rx)(n)$으로 보내는 범함수는 $\ell^\infty(\mathbb{N})'$에 들고 $\mathrm{c}_0(\mathbb{N})$에서 $0$이다. (i)에 의해
$$
\begin{aligned}
I_{n,m} = \{&b \in \{0, 1\}^{\mathbb{N}} : \\
&|(R1_{A_b})(n)| \ge 1/m\}
\end{aligned}
$$
은 유한집합이다. $R1_{A_b} \ne 0$인 $b$ 전체의 집합 $J$는 이들의 합집합이다.

[[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (3)에 의해 단사 $f : \{0, 1\}^{\mathbb{N}} \to \mathbb{R}$이 있다. 하나를 정해 둔다. $b \in J$에 대하여 $b \in I_{n,m}$인 $(n, m)$ 가운데 $n + m$이 가장 작고, 그 가운데 $n$이 가장 작은 것을 잡는다. $f(b') < f(b)$인 $b' \in I_{n,m}$의 개수를 $l$이라 하고 $g(b) = (n, m, l + 1)$이라 하자. $g : J \to \mathbb{N} \times \mathbb{N} \times \mathbb{N}$은 단사이다. 실제로 $b, c \in I_{n,m}$이 서로 다르고 $f(b) < f(c)$이면, $f$의 값이 $f(c)$보다 작은 원소에는 $f(b)$보다 작은 것이 모두 있고 $b$가 더 있으므로 두 개수가 다르다. [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (3)과 (2)의 (ii)에 의해 $J$는 가산이다.

**(3).** (i) 그런 $R$가 있다고 하자. (1)에 의해 $A_b$는 무한집합이므로 $1_{A_b}$는 $0$으로 수렴하지 않고, $R1_{A_b} \ne 0$이다. (2)의 (ii)에 의해 $\{0, 1\}^{\mathbb{N}}$은 가산이다. 실수 전체와 자연수의 멱집합의 크기의 (3)에 의해 $\mathbb{R}$과 크기가 같으므로 $\mathbb{R}$이 가산이 되어 같은 항목의 (4)에 어긋난다.

(ii) $P$가 상이 $\mathrm{c}_0(\mathbb{N})$인 유계 사영이면, 보완되는 부분공간의 (1)의 (i)에 의해 $R = i - P$의 핵이 $\mathrm{c}_0(\mathbb{N})$이다. 여기서 $i$는 $\ell^\infty(\mathbb{N})$의 항등함수이다. 이것은 (i)에 어긋난다.

(iii) 그런 $T$를 $\ell^\infty(\mathbb{N})$으로의 사상으로 보면 상이 $\mathrm{c}_0(\mathbb{N})$인 유계 사영이 되어 (ii)에 어긋난다.

(iv) $\ell^\infty(\mathbb{N})$은 바나흐 공간이고 $\mathrm{c}_0(\mathbb{N})$은 그 닫힌 부분공간이다. 닫힌 여공간이 있으면 보완되는 부분공간의 (2)에 의해 $\mathrm{c}_0(\mathbb{N})$이 보완되어 (ii)에 어긋난다.
:::

## 예시와 반례

:::example[두 길의 교집합]
$b = (0, 1, 1, 0, 0, \dots)$이고 $b' = (0, 1, 0, 0, 0, \dots)$이라 합시다. $a_b$는 $2, 5, 11, 22, 44, \dots$이고 $a_{b'}$은 $2, 5, 10, 20, 40, \dots$입니다. 처음 다른 자리는 $k = 3$이고 $A_b \cap A_{b'} = \{2, 5\}$의 원소는 $2$개입니다.
:::

:::counterexample[수렴하는 수열의 공간 안에서는 보완된다]
수렴하는 수열 전체의 공간을 $\mathrm{c}$라 합시다. $x \in \mathrm{c}$에서 극한을 뺀 수열, 곧 $n$번째 항이 $x(n) - \lim_{k \to \infty} x(k)$인 수열을 $Px$라 하면 $P$는 상이 $\mathrm{c}_0(\mathbb{N})$인 유계 사영이고 $\lVert P \rVert_{\mathrm{op}} \le 2$입니다. 보완되는지는 부분공간만의 성질이 아니라 그것이 든 전체 공간에 따라 달라집니다.
:::

:::counterexample[0 으로 가는 수열에서 0 이 아닌 범함수]
(2)의 (i)에서 $\mathrm{c}_0(\mathbb{N})$에서 $0$이라는 가정을 빼면 결론이 거짓입니다. $\varphi(x) = x(2)$는 $b(1) = 0$인 모든 $b$에서 $\varphi(1_{A_b}) = 1$입니다. 그런 $b$는 무한히 많습니다. 이 $1_{A_b}$들은 점 $2$에서 모두 겹치고, 그 겹침은 유한 개의 좌표를 무시해야 없어집니다.
:::

## 확인 질문

:::check[(3)의 (i)에서 공역 $\ell^\infty(\mathbb{N})$을 $\ell^\infty(I)$로 바꾸면 어느 단계가 안 되는가?]
$I$가 비가산이면 $J$를 가산 개의 유한집합의 합집합으로 적는 단계가 안 됩니다. $n$의 자리에 비가산 개의 번호가 오므로 $I_{n,m}$이 비가산 개가 되고, 유한집합을 비가산 개 합친 집합은 비가산일 수 있습니다.
:::

:::check[힐베르트 공간에서는 이런 일이 왜 일어나지 않는가?]
닫힌 부분공간마다 직교사영이 있고 그것이 유계 사영이기 때문입니다. $\ell^\infty(\mathbb{N})$의 노름은 내적에서 나오지 않습니다.
:::
