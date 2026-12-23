---
title: 약하게 수렴하는 수열은 유계
title_en: Weakly Convergent Sequences Are Bounded
aliases: [약하게 유계인 수열은 유계, 약수렴 수열의 유계성, 약하게 유계, weakly bounded sequence, weakly convergent sequences are bounded, weak boundedness implies boundedness]
kind: theorem
field: functional-analysis
msc: ["46C05", "46B10", "47A30"]
level: undergrad
summary: 힐베르트 공간의 수열에서 벡터마다 내적이 유계이면 노름도 유계이다. 그래서 약하게 수렴하는 수열은 유계이고, 약한 수렴에 관한 여러 판정에서 유계라는 가정을 따로 적지 않아도 된다. 공간이 가분일 필요는 없다. 작용소의 수열과 쌍대공간이 가분인 노름공간에서도 같은 꼴이 성립한다.
requires: [normed-space, hilbert-space, separable-normed-space, orthogonal-decomposition-of-a-hilbert-space, riesz-representation-in-hilbert-space, bounded-linear-operator, space-of-bounded-operators, duals-of-lp-spaces, uniform-boundedness-principle, hahn-banach-theorem, weak-convergence-in-a-hilbert-space, bounded-sequence-in-metric-space, limit-superior-and-inferior, dense-subset, interior-and-closure, finitely-supported-and-null-functions, lp-space-on-a-set, square-integral-completion, riemann-integral]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "4.1.2 Compact operators: generalities, 약한 수렴의 정의와 Theorem 4.1 의 증명 (pp.94–95); 3.5 Baire's Theorem and the uniform boundedness principle, Theorem 3.13 (p.71)"
    checked: original
    note: "Theorem 4.1 은 콤팩트 작용소가 약하게 수렴하는 수열을 노름으로 수렴하는 수열로 보낸다는 정리이고, 그 증명의 첫 문장이 바나흐 공간에서 약하게 수렴하는 수열의 노름이 유계라는 것을 'By Banach-Steinhaus'라는 말로 쓴다. (3)의 앞부분이다. 출처는 가분을 가정하지 않은 Theorem 3.13 을 쓴다. 이 항목은 힐베르트 공간에서 수열의 생성의 폐포로 옮겨, 가분 바나흐 공간의 고른 유계 원리만 쓴다."
  - ref: arcozzi-functional-analysis
    loc: "3.4.1.1 The weak topology, Proposition 3.4 의 (2) (pp.65–66); 3.8 Sesquilinear forms on Hilbert spaces, Proposition 3.9 와 그 증명 (pp.82–83); 3.5절, Exercise 3.12 (p.72)"
    checked: original
    note: "Proposition 3.4 의 (2)는 노름이 유계라는 가정 없이 약한 극한의 노름을 하극한으로 어림한 것이다((3)의 뒷부분). Proposition 3.9 는 자리마다 유계인 반쌍선형 형식이 유계라는 것이고, 둘째 자리의 벡터 y 마다 첫째 자리에 관한 범함수를 나타내는 벡터를 잡고, y 가 단위 공을 움직일 때 그 벡터들의 노름을 고른 유계 원리로 어림한다. (1)의 증명도 벡터를 내적이 주는 범함수로 바꾸어 같은 원리를 쓴다. Exercise 3.12 는 바나흐 공간에 값을 갖고 범함수마다 립시츠인 함수가 립시츠라는 것을 보이라는 문제로, 범함수마다의 어림에서 노름의 어림을 얻는 다른 예이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라 $\mathbb{K}$는 [[normed-space|노름공간]], 힐베르트 공간은 [[hilbert-space|힐베르트 공간]]의 것이고, 약한 수렴과 약한 극한은 [[weak-convergence-in-a-hilbert-space|힐베르트 공간의 약한 수렴]]의 것이다. $\operatorname{span}_{\mathbb{K}} S$는 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]], 가분은 [[separable-normed-space|가분 거리공간과 가분 노름공간]], $\mathscr{L}(X, Y)$는 [[space-of-bounded-operators|유계 작용소의 공간]], 유계 범함수는 [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 것이다. $\liminf$는 [[limit-superior-and-inferior|상극한과 하극한]]의 것이다. 노름공간의 수열 $(x_n)$이 유계인 것은 정확히 모든 $n$에서 노름이 $B$ 이하인 실수 $B$가 있을 때이고, $\mathbb{K}$의 수열은 절댓값을 노름으로 하여 말한다.

$H$, $H'$은 $\mathbb{K}$ 위의 힐베르트 공간이고 $(x_n)$은 $H$의 수열이며, $M$은 $\operatorname{span}_{\mathbb{K}} \{x_n : n \in \mathbb{N}\}$의 폐포이다. $H$가 가분이라는 가정은 없다.

1. (벡터마다 유계이면 유계) 모든 $y \in M$에서 스칼라의 수열 $(\langle x_n, y \rangle)$이 유계이면 $(x_n)$은 유계이다. 특히 모든 $y \in H$에서 $(\langle x_n, y \rangle)$이 유계이면 그렇다.
2. (유계가 아닌 수열) $(x_n)$이 유계가 아니면, $(\langle x_n, y \rangle)$이 유계가 아닌 $y \in H$ 전체의 집합은 $H$에서 조밀하다.
3. (약하게 수렴하는 수열) $(x_n)$이 $x$로 약하게 수렴하면 $(x_n)$은 유계이고
   $$
   \lVert x \rVert \le \liminf_{n \to \infty} \lVert x_n \rVert
   $$
   이다.
4. (약한 수렴의 판정) $S \subseteq H$이고 $\operatorname{span}_{\mathbb{K}} S$가 $H$에서 조밀하며 $x \in H$라 하자. $(x_n)$이 $x$로 약하게 수렴하는 것은 정확히, $(x_n)$이 유계이고 모든 $s \in S$에서 $(\langle x_n, s \rangle)$이 $\langle x, s \rangle$로 수렴할 때이다.
5. (극한을 모르는 경우) 모든 $y \in H$에서 $(\langle x_n, y \rangle)$이 $\mathbb{K}$에서 수렴하면, $(x_n)$이 약하게 수렴하는 $x \in H$가 정확히 하나 있다.
6. (노름으로 수렴하는 수열과의 내적) $(x_n)$이 $x$로 약하게 수렴하고 $H$의 수열 $(y_n)$이 $y$로 노름으로 수렴하면 $(\langle x_n, y_n \rangle)$은 $\langle x, y \rangle$로 수렴한다.
7. (작용소의 수열) $H$가 가분이고 $(T_n)$이 $\mathscr{L}(H, H')$의 수열이라 하자. 모든 $v \in H$와 $w \in H'$에서 $(\langle T_n v, w \rangle)$이 유계이면, 모든 $n$에서 $\lVert T_n \rVert_{\mathrm{op}} \le C$인 실수 $C$가 있다. $H'$은 가분이 아니어도 된다.
8. (쌍대공간이 가분인 노름공간) $X$가 $\mathbb{K}$ 위의 가분 노름공간이고 $\mathscr{L}(X, \mathbb{K})$도 가분이라 하자. $X$는 바나흐 공간이 아니어도 된다. $X$의 수열 $(z_n)$이 있어 $X$ 위의 모든 유계 범함수 $\varphi$에서 $(\varphi(z_n))$이 유계이면 $(z_n)$은 유계이다.
:::

:::english
The scalars $\mathbb{K}$ are as in the entry on normed spaces, Hilbert spaces as in the entry on Hilbert spaces, and weak convergence and weak limits as in the entry on weak convergence in a Hilbert space. The notation $\operatorname{span}_{\mathbb{K}} S$ is as in the entry on the orthogonal decomposition of a Hilbert space, separability as in the entry on separable metric spaces, $\mathscr{L}(X, Y)$ as in the entry on the space of bounded operators, and bounded functionals as in the entry on bounded functionals on sequence spaces. The limit inferior is as in the entry on limits superior and inferior. A sequence $(x_n)$ in a normed space is bounded exactly when there is a real number $B$ such that every $x_n$ has norm at most $B$; for sequences in $\mathbb{K}$ the norm is the absolute value.

Let $H$ and $H'$ be Hilbert spaces over $\mathbb{K}$, let $(x_n)$ be a sequence in $H$, and let $M$ be the closure of $\operatorname{span}_{\mathbb{K}} \{x_n : n \in \mathbb{N}\}$. $H$ is not assumed to be separable.

1. (Bounded against each vector) If the sequence of scalars $(\langle x_n, y \rangle)$ is bounded for every $y \in M$, then $(x_n)$ is bounded. In particular this holds if $(\langle x_n, y \rangle)$ is bounded for every $y \in H$.
2. (Unbounded sequences) If $(x_n)$ is not bounded, then the set of all $y \in H$ for which $(\langle x_n, y \rangle)$ is not bounded is dense in $H$.
3. (Weakly convergent sequences) If $(x_n)$ converges weakly to $x$, then $(x_n)$ is bounded and
   $$
   \lVert x \rVert \le \liminf_{n \to \infty} \lVert x_n \rVert.
   $$
4. (A test for weak convergence) Let $S \subseteq H$ be such that $\operatorname{span}_{\mathbb{K}} S$ is dense in $H$, and let $x \in H$. Then $(x_n)$ converges weakly to $x$ exactly when $(x_n)$ is bounded and $(\langle x_n, s \rangle)$ converges to $\langle x, s \rangle$ for every $s \in S$.
5. (When the limit is not known) If $(\langle x_n, y \rangle)$ converges in $\mathbb{K}$ for every $y \in H$, then there is exactly one $x \in H$ to which $(x_n)$ converges weakly.
6. (Pairing with a norm convergent sequence) If $(x_n)$ converges weakly to $x$ and a sequence $(y_n)$ in $H$ converges in norm to $y$, then $(\langle x_n, y_n \rangle)$ converges to $\langle x, y \rangle$.
7. (Sequences of operators) Let $H$ be separable and let $(T_n)$ be a sequence in $\mathscr{L}(H, H')$. If $(\langle T_n v, w \rangle)$ is bounded for all $v \in H$ and $w \in H'$, then there is a real number $C$ with $\lVert T_n \rVert_{\mathrm{op}} \le C$ for every $n$. Here $H'$ need not be separable.
8. (Normed spaces with a separable dual) Let $X$ be a separable normed space over $\mathbb{K}$ such that $\mathscr{L}(X, \mathbb{K})$ is also separable. Here $X$ need not be a Banach space. If $(z_n)$ is a sequence in $X$ such that $(\varphi(z_n))$ is bounded for every bounded functional $\varphi$ on $X$, then $(z_n)$ is bounded.
:::

## 직관

벡터 $y$를 하나 정하고 $x_n$을 그 방향에서만 보면 수 $\langle x_n, y \rangle$가 보입니다. 약하게 수렴한다는 것은 이렇게 한 방향씩 본 결과가 모두 수렴한다는 뜻입니다. 어느 방향에서 보아도 멀리 달아나지 않는 수열이 실제로 멀리 달아날 수 있을까요? 방향이 유한 개뿐이면 그럴 수 없습니다. 무한히 많은 방향이 있으면, 번호마다 새로운 방향으로 조금씩 더 멀리 나가는 수열을 떠올릴 수 있습니다. $\ell^2(\mathbb{N})$의 $n e_n$이 그렇습니다. 좌표 하나하나에서는 $0$으로 가지만, 좌표를 모두 조금씩 섞은 방향에서 보면 유계가 아닐 수 있습니다. (1)은 유계가 아닌 수열이라면 그것을 드러내는 방향이 언제나 있다고 말합니다.

까닭은 벡터를 범함수로 바꾸어 보는 데 있습니다. $x_n$은 $y$를 $\langle y, x_n \rangle$으로 보내는 범함수이고 그 노름은 $\lVert x_n \rVert$입니다. 그러면 "방향마다 유계"는 범함수들이 점마다 유계라는 말이 되고, 고른 유계 원리가 노름의 어림을 줍니다.

고른 유계 원리는 가분 공간의 정리입니다. 그런데 수열 하나를 다룰 때는 그 수열이 생성하는 부분만 보면 됩니다. 이 부분은 벡터 $x_1, x_2, \dots$의 일차결합으로 어림되므로 가분이고, 이것과 수직인 방향에서는 모든 $x_n$의 내적이 $0$입니다. 그래서 $H$가 아무리 커도 됩니다.

## 증명

:::idea
수열의 생성의 폐포 $M$은 가분인 힐베르트 공간이다. $M$ 위에서 $x_n$이 주는 범함수들에 고른 유계 원리를 쓴다.
:::

:::hint
$y \in M$에서의 값이 $\langle y, x_n \rangle$인 범함수의 노름은 무엇인가?
:::

:::hint
(2)에서 $y \in H$를 $M$의 벡터와 $M$에 수직인 벡터의 합으로 나누고, 앞의 것만 조금 바꾼다.
:::

:::proof
**준비.** $\operatorname{span}_{\mathbb{K}} \{x_n : n \in \mathbb{N}\}$은 부분공간이므로 노름공간의 (5)의 (ii)에 의해 $M$은 $H$의 닫힌 부분공간이고, 힐베르트 공간의 (2)의 (i)에 의해 힐베르트 공간이다. 생성의 원소는 모두 어떤 자연수 $n$과 스칼라 $\alpha_1, \dots, \alpha_n$에 대한 $\sum_{k=1}^{n} \alpha_k x_k$ 꼴이다. $M$의 모든 벡터는 이런 벡터로 얼마든지 가까이 어림되므로 가분 거리공간과 가분 노름공간의 (7)에 의해 $M$은 가분이다. 곧 $M$은 가분 바나흐 공간이다.

자연수 $n$에 대하여 $f_n(y) = \langle y, x_n \rangle$으로 $f_n : M \to \mathbb{K}$를 정하자. $x_n \in M$이므로 [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (1)을 내적공간 $M$에 쓰면 $f_n \in \mathscr{L}(M, \mathbb{K})$이고 $\lVert f_n \rVert_{\mathrm{op}} = \lVert x_n \rVert$이다. 또 $|f_n(y)| = |\langle x_n, y \rangle|$이다.

**(1).** 가정에 의해 $\{f_n : n \in \mathbb{N}\}$은 점마다 유계이다. [[uniform-boundedness-principle|고른 유계 원리]]의 (2)에 의해 모든 $n$에서 $\lVert x_n \rVert = \lVert f_n \rVert_{\mathrm{op}} \le C$인 실수 $C$가 있다. 가정이 $H$의 모든 벡터에서 성립하면 $M$의 모든 벡터에서도 성립한다.

**(2).** $(x_n)$이 유계가 아니면 실수 $C$마다 $\lVert f_n \rVert_{\mathrm{op}} > C$인 $n$이 있다. 고른 유계 원리의 (3)에 의해, $(\langle x_n, m \rangle)$이 유계가 아닌 $m \in M$ 전체의 집합 $D$는 $M$에서 조밀하다.

$y \in H$이고 $\varepsilon$이 양의 실수라 하자. $P$를 $M$으로의 직교사영이라 하고 $\lVert m - Py \rVert < \varepsilon$인 $m \in D$를 잡아 $y' = m + (y - Py)$라 하자. $\lVert y' - y \rVert = \lVert m - Py \rVert < \varepsilon$이다. 힐베르트 공간의 직교분해의 (3)의 (iii)에 의해 $y - Py \in M^\perp$이므로 모든 $n$에서 $\langle x_n, y' \rangle = \langle x_n, m \rangle$이고, 이 수열은 유계가 아니다.

**(3).** 모든 $y \in H$에서 $(\langle x_n, y \rangle)$은 수렴하므로 유계이다([[bounded-sequence-in-metric-space|거리공간의 유계인 수열]]의 (3)). (1)에 의해 $(x_n)$은 유계이고, 부등식은 힐베르트 공간의 약한 수렴의 (3)의 (ii)이다.

**(4), (5), (6).** 약한 수렴 항목의 (4)는 유계인 수열에 대한 진술이다. (4)에서 약하게 수렴한다고 하면 (3)에 의해 $(x_n)$은 유계이고, $S$에서의 수렴은 정의에서 나온다. 거꾸로는 그 (4)의 (i)이다. (5)에서는 (3)의 증명과 같이 $(x_n)$이 유계이므로 그 (4)의 (ii)를 $S = H$에 쓴다. (6)에서는 (3)에 의해 $(x_n)$이 유계이므로 그 (4)의 (iii)을 쓴다.

**(7).** $v \in H$라 하자. $H'$의 수열 $(T_n v)$에 (1)을 쓰면 $(T_n v)$는 유계이다. 따라서 $\{T_n : n \in \mathbb{N}\}$은 점마다 유계이고, $H$는 가분 바나흐 공간이므로 고른 유계 원리의 (2)를 쓴다.

**(8).** $Z = \mathscr{L}(X, \mathbb{K})$라 하자. 유계 작용소의 공간의 (5)에 의해 $Z$는 바나흐 공간이고 가정에 의해 가분이다. [[hahn-banach-theorem|한–바나흐 정리]]의 (5)에 의해 $(Jz_n)(\varphi) = \varphi(z_n)$인 $Jz_n \in \mathscr{L}(Z, \mathbb{K})$가 있고 $\lVert Jz_n \rVert_{\mathrm{op}} = \lVert z_n \rVert_X$이다. 가정은 $\{Jz_n : n \in \mathbb{N}\}$이 점마다 유계라는 것이므로 고른 유계 원리의 (2)에 의해 이 노름들은 유계이다.
:::

## 예시와 반례

:::example[단위벡터에 스칼라를 곱한 수열]
$(a_n)$이 $\mathbb{K}$의 수열이고 $\ell^2(\mathbb{N})$에서 $x_n = a_n e_n$이라 합시다. $(x_n)$이 $0$으로 약하게 수렴하는 것은 정확히 $(a_n)$이 유계일 때입니다. $\lVert x_n \rVert = |a_n|$이므로 약하게 수렴하면 (3)에 의해 $(a_n)$은 유계입니다. 거꾸로 $(a_n)$이 유계이면 모든 $k$에서 $\langle x_n, e_k \rangle$는 $n > k$일 때 $0$이므로 $S = \{e_k : k \in \mathbb{N}\}$에 (4)를 쓸 수 있습니다.

$a_n = \sqrt{n}$처럼 유계가 아니면 (2)에 의해 $(\langle x_n, y \rangle)$이 유계가 아닌 $y$가 조밀하게 있습니다.
:::

:::example[ℓ¹ 과 짝지은 c₀ 의 수열]
$\mathrm{c}_0(\mathbb{N})$은 가분이고([[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (7)), 수열공간의 유계 범함수의 (4)에 의해 그 위의 유계 범함수는 $z$에서의 값이 $\sum_{k \in \mathbb{N}} z(k)\,y(k)$인 함수이고, $y \in \ell^1(\mathbb{N})$마다 하나씩 있습니다. 이 대응은 노름을 지키는 전단사 선형사상입니다. $\ell^1(\mathbb{N})$이 가분이므로 (8)을 쓸 수 있습니다. 모든 $y \in \ell^1(\mathbb{N})$에서 $\sum_{k \in \mathbb{N}} z_n(k)\,y(k)$가 $n$에 대하여 유계이면 $\lVert z_n \rVert_{\ell^\infty}$도 유계입니다.
:::

:::counterexample[연속함수마다 적분이 수렴하지만 약하게 수렴하지 않는 수열]
$[0, 1]$에서 $0 \le t \le \frac{1}{n}$이면 $f_n(t) = 2n(1 - nt)$, 그 밖에서는 $f_n(t) = 0$이라 합시다. $f_n$은 $0$ 이상이고 적분이 $1$인 연속함수입니다. $g \in C([0, 1], \mathbb{K})$이면
$$
\begin{aligned}
&\Bigl|\int_0^1 f_n(t)\, \overline{g(t)}\, dt - \overline{g(0)}\Bigr| \\
&\quad \le \int_0^{1/n} f_n(t)\, |g(t) - g(0)|\, dt
\end{aligned}
$$
이고 $g$는 $0$에서 연속이므로 왼쪽은 $0$으로 수렴합니다. [[square-integral-completion|적분 내적을 준 연속함수의 공간의 완비화]] $\mathbf{L}^2([0, 1])$에서 $(\langle Jf_n, Jg \rangle)$이 수렴하고, 이런 $Jg$ 전체는 조밀합니다.

그러나 $\lVert Jf_n \rVert^2 = \int_0^{1/n} 4n^2(1 - nt)^2\, dt = \frac{4n}{3}$이므로 (3)에 의해 $(Jf_n)$은 어느 벡터로도 약하게 수렴하지 않습니다. (4)에서 유계라는 조건을 뺄 수 없고, 조밀한 부분집합에서 수렴하는 것만으로는 (5)의 결론을 얻지 못합니다.
:::

:::counterexample[완비가 아닌 내적공간의 수열]
$\mathrm{c}_{00}(\mathbb{N})$에 $\ell^2(\mathbb{N})$의 내적을 주고 $x_n = n e_n$이라 합시다. $y \in \mathrm{c}_{00}(\mathbb{N})$이면 충분히 큰 $n$에서 $\langle x_n, y \rangle = n\,\overline{y(n)} = 0$이므로 이 수열은 $0$으로 수렴하고 유계입니다. 그런데 $\lVert x_n \rVert = n$입니다. (1)에서 $H$가 힐베르트 공간이라는 가정을 내적공간으로 바꾸면 성립하지 않을 수 있습니다.

(8)은 완비를 요구하지 않지만 이 예와 어긋나지 않습니다. (8)의 가정은 모든 유계 범함수에 대한 것이고, $\mathrm{c}_{00}(\mathbb{N})$ 위에는 $\mathrm{c}_{00}(\mathbb{N})$의 벡터와의 내적이 아닌 유계 범함수도 있습니다. $\varphi(z) = \sum_{k \in \mathbb{N}} k^{-3/4} z(k)$가 그렇고, $\varphi(x_n) = n^{1/4}$은 유계가 아닙니다. $k$에서의 값이 $k^{-3/4}$인 함수가 $\ell^2(\mathbb{N})$에 속하므로 $\varphi$는 유계 범함수입니다.
:::

## 확인 질문

:::check[$(x_n)$과 $(y_n)$이 모두 약하게 수렴하면 $(\langle x_n, y_n \rangle)$은 유계인가? 수렴하는가?]
유계입니다. (3)에 의해 두 수열이 유계이고 $|\langle x_n, y_n \rangle| \le \lVert x_n \rVert \lVert y_n \rVert$입니다. 수렴하지는 않을 수 있습니다. $\ell^2(\mathbb{N})$에서 $x_n = e_n$으로 두고, $n$이 짝수이면 $y_n = e_n$, 홀수이면 $y_n = 0$이라 하면 둘 다 $0$으로 약하게 수렴하지만 내적은 $1$과 $0$을 번갈아 갖습니다.
:::

:::check[유계가 아닌 수열에 약하게 수렴하는 부분수열이 있을 수 있는가?]
있을 수 있습니다. $n$이 짝수이면 $x_n = 0$, 홀수이면 $x_n = n e_1$인 수열이 그렇습니다. 그러나 모든 실수 $B$에 대하여 어떤 번호부터 $\lVert x_n \rVert > B$이면 그런 부분수열은 없습니다. 이때는 모든 부분수열이 유계가 아니므로 (3)에 어긋납니다.
:::
