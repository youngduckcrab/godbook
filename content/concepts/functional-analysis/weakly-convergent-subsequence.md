---
title: 유계 수열의 약하게 수렴하는 부분수열
title_en: Weakly Convergent Subsequences of Bounded Sequences
aliases: [약한 콤팩트성, 수열판 바나흐–알라오글루 정리(힐베르트 공간), 대각선으로 부분수열 고르기, weak sequential compactness, sequential Banach-Alaoglu theorem in a Hilbert space, diagonal argument for subsequences]
kind: theorem
field: functional-analysis
msc: ["46C05", "46B50", "03E25"]
level: undergrad
summary: 유계인 스칼라 수열마다 수렴하는 부분수열 하나를 식으로 정하고, 재귀와 대각선으로 셀 수 있게 많은 수열을 한 첨자열에서 함께 수렴하게 한다. 이것으로 아무 힐베르트 공간에서나 유계인 수열이 약하게 수렴하는 부분수열을 가짐을 선택 없이 증명하고, 닫힌 볼록집합이 약한 극한에 닫혀 있음을 보인다.
requires: [normed-space, hilbert-space, weak-convergence-in-a-hilbert-space, orthogonal-decomposition-of-a-hilbert-space, closest-point-in-a-hilbert-space, orthonormal-family, subsequence, limit-superior-and-inferior, recursion-theorem, well-ordering-principle, convergence-of-complex-sequences, sequence-in-a-space, function-composition, lp-space-on-a-set, finitely-supported-and-null-functions, dense-subset]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.4.2.3 Banach-Alaoglu theorem: the sequential form, Theorem 3.11 (pp.69–70)"
    checked: original
    note: "출처는 가분 바나흐 공간의 쌍대공간의 단위 공에서 부분수열을 얻는다. 단계마다 부분수열을 택하고 대각선을 따라가는 길이 (2)와 같다. 출처는 'Such sequence exists because' 로 유계성을 들어 있다는 것만 말하고, 이 항목은 (1)에서 부분수열을 식으로 정한다. 힐베르트 공간에서는 수열 자신과의 내적만으로 확인하면 되므로 (3)에 가분이라는 가정이 없다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "6.0.5 (p.22)"
    checked: original
    note: "힐베르트 공간의 닫힌 단위 공이 약한 위상으로 콤팩트라는 것의 증명에는 티호노프 정리가 필요하다고 적는다. (4)의 (ii)는 수열에 관한 진술이고 그 콤팩트성과 다른 말이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라 $\mathbb{K}$와 힐베르트 공간은 [[hilbert-space|힐베르트 공간]]의 것이고, 약한 수렴과 약한 극한, 벡터의 수열의 부분수열은 [[weak-convergence-in-a-hilbert-space|힐베르트 공간의 약한 수렴]]의 것이다. 첨자열은 [[subsequence|부분수열]]의 것이고, $\limsup$은 [[limit-superior-and-inferior|상극한과 하극한]]의 것이다. $\operatorname{span}_{\mathbb{K}} S$와 $S^\perp$는 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 것이다. $H$는 $\mathbb{K}$ 위의 힐베르트 공간이다.

**정해진 첨자열.** $\alpha = (\alpha_n)$이 유계인 실수열이고 $L = \limsup_{n \to \infty} \alpha_n$이라 하자. 아래 (1)에 의해 다음 식의 최솟값이 모두 있고, 이것으로 재귀적으로 정한 첨자열을 $\mathsf{p}[\alpha]$로 쓴다.
$$
\begin{aligned}
&\mathsf{p}[\alpha](1) \\
&\quad = \min\{q \in \mathbb{N} : |\alpha_q - L| < 1\}, \\
&\mathsf{p}[\alpha](j + 1) \\
&\quad = \min\Bigl\{q \in \mathbb{N} : q > \mathsf{p}[\alpha](j), \\
&\qquad\qquad |\alpha_q - L| < \tfrac{1}{j + 1}\Bigr\}
\end{aligned}
$$
$\alpha$가 유계인 복소수열이면, 실수부의 수열 $\operatorname{Re} \alpha$에 대한 $\mathsf{p}' = \mathsf{p}[\operatorname{Re} \alpha]$와 허수부의 부분수열 $(\operatorname{Im} \alpha) \circ \mathsf{p}'$에 대한 $\mathsf{p}''= \mathsf{p}[(\operatorname{Im} \alpha) \circ \mathsf{p}']$으로 $\mathsf{p}[\alpha] = \mathsf{p}' \circ \mathsf{p}''$이라 한다. $\mathsf{p}[\alpha]$는 $\alpha$만으로 정해진다. 기호 $\mathsf{p}$는 이 항목에서만 쓴다.

1. (스칼라 수열) $\alpha$가 $\mathbb{K}$의 유계인 수열이면 $\mathsf{p}[\alpha]$는 첨자열이고 부분수열 $\alpha \circ \mathsf{p}[\alpha]$는 수렴한다. $\mathbb{K} = \mathbb{R}$이면 그 극한은 $\limsup_{n \to \infty} \alpha_n$이다.
2. (대각선으로 함께 수렴시키기) 자연수 $k$마다 $\mathbb{K}$의 유계인 수열 $\alpha_k$가 주어져 있다고 하자. 곧 $k$를 $\alpha_k$로 보내는 함수가 주어져 있다. $r_0$을 $\mathbb{N}$의 항등함수라 하고
   $$
   r_k = r_{k-1} \circ \mathsf{p}[\alpha_k \circ r_{k-1}]
   $$
   로 자연수 $k$마다 재귀적으로 정하면, $r(j) = r_j(j)$로 정한 함수 $r$은 첨자열이고 모든 자연수 $k$에서 $\alpha_k \circ r$은 수렴한다. $r$은 주어진 함수만으로 정해진다.
3. (유계 수열의 약하게 수렴하는 부분수열) $(x_n)$이 $H$의 수열이고 $B \ge 0$이 모든 $n$에서 $\lVert x_n \rVert \le B$를 만족하면, $(x_n)$은 약하게 수렴하는 부분수열을 갖는다. 더 자세히, $n$번째 항이 $\langle x_n, x_k \rangle$인 수열 $\alpha_k$에 (2)를 써서 얻은 첨자열 $r$에 대하여 $(x_{r(j)})$는 어떤 $x \in H$로 약하게 수렴하고, $\lVert x \rVert \le B$이며 $x$는 $\operatorname{span}_{\mathbb{K}} \{x_n : n \in \mathbb{N}\}$의 폐포에 든다. $H$가 가분이라는 가정은 없다.
4. (닫힌 볼록집합) $K$가 $H$의 공집합이 아닌 닫힌 볼록집합([[closest-point-in-a-hilbert-space|힐베르트 공간의 가장 가까운 점]])이라 하자.
   - (i) $K$의 수열이 $x \in H$로 약하게 수렴하면 $x \in K$이다. 특히 닫힌 부분공간의 수열의 약한 극한은 그 부분공간에 든다.
   - (ii) $K$가 유계이면 $K$의 모든 수열은 $K$의 점으로 약하게 수렴하는 부분수열을 갖는다. 특히 $\{x \in H : \lVert x \rVert \le 1\}$이 그렇다.
5. (전체 수열의 약한 수렴) $(x_n)$이 $H$의 유계인 수열이고 $x \in H$라 하자. $(x_n)$의 약하게 수렴하는 모든 부분수열의 약한 극한이 $x$이면 $(x_n)$이 $x$로 약하게 수렴한다.
:::

:::english
The scalars $\mathbb{K}$ and Hilbert spaces are as in the entry on Hilbert spaces, and weak convergence, weak limits and subsequences of sequences of vectors are as in the entry on weak convergence in a Hilbert space. Index sequences are as in the entry on subsequences, and $\limsup$ is as in the entry on limit superior and inferior. $\operatorname{span}_{\mathbb{K}} S$ and $S^\perp$ are as in the entry on orthogonal decomposition of a Hilbert space. $H$ is a Hilbert space over $\mathbb{K}$.

**A determined index sequence.** Let $\alpha = (\alpha_n)$ be a bounded sequence of real numbers and $L = \limsup_{n \to \infty} \alpha_n$. By (1) below all the minima in the following formulas exist, and the index sequence defined recursively by them is written $\mathsf{p}[\alpha]$.
$$
\begin{aligned}
&\mathsf{p}[\alpha](1) \\
&\quad = \min\{q \in \mathbb{N} : |\alpha_q - L| < 1\}, \\
&\mathsf{p}[\alpha](j + 1) \\
&\quad = \min\Bigl\{q \in \mathbb{N} : q > \mathsf{p}[\alpha](j), \\
&\qquad\qquad |\alpha_q - L| < \tfrac{1}{j + 1}\Bigr\}
\end{aligned}
$$
If $\alpha$ is a bounded sequence of complex numbers, put $\mathsf{p}' = \mathsf{p}[\operatorname{Re} \alpha]$ for the sequence $\operatorname{Re} \alpha$ of real parts, $\mathsf{p}'' = \mathsf{p}[(\operatorname{Im} \alpha) \circ \mathsf{p}']$ for the subsequence $(\operatorname{Im} \alpha) \circ \mathsf{p}'$ of the imaginary parts, and $\mathsf{p}[\alpha] = \mathsf{p}' \circ \mathsf{p}''$. The index sequence $\mathsf{p}[\alpha]$ is determined by $\alpha$ alone. The symbol $\mathsf{p}$ is used only in this entry.

1. (Scalar sequences) If $\alpha$ is a bounded sequence in $\mathbb{K}$, then $\mathsf{p}[\alpha]$ is an index sequence and the subsequence $\alpha \circ \mathsf{p}[\alpha]$ converges. If $\mathbb{K} = \mathbb{R}$, its limit is $\limsup_{n \to \infty} \alpha_n$.
2. (Making many sequences converge along the diagonal) Suppose that for each positive integer $k$ a bounded sequence $\alpha_k$ in $\mathbb{K}$ is given, that is, a function sending $k$ to $\alpha_k$ is given. Let $r_0$ be the identity function of $\mathbb{N}$ and define recursively, for positive integers $k$,
   $$
   r_k = r_{k-1} \circ \mathsf{p}[\alpha_k \circ r_{k-1}].
   $$
   Then the function $r$ defined by $r(j) = r_j(j)$ is an index sequence, and $\alpha_k \circ r$ converges for every positive integer $k$. The index sequence $r$ is determined by the given function alone.
3. (Weakly convergent subsequences of bounded sequences) If $(x_n)$ is a sequence in $H$ and $B \ge 0$ satisfies $\lVert x_n \rVert \le B$ for all $n$, then $(x_n)$ has a weakly convergent subsequence. More precisely, let $r$ be the index sequence obtained from (2) for the sequences $\alpha_k$ with $n$th term $\langle x_n, x_k \rangle$. Then $(x_{r(j)})$ converges weakly to some $x \in H$, we have $\lVert x \rVert \le B$, and $x$ lies in the closure of $\operatorname{span}_{\mathbb{K}} \{x_n : n \in \mathbb{N}\}$. It is not assumed that $H$ is separable.
4. (Closed convex sets) Let $K$ be a nonempty closed convex subset of $H$, as in the entry on the closest point in a Hilbert space.
   - (i) If a sequence in $K$ converges weakly to $x \in H$, then $x \in K$. In particular, the weak limit of a sequence in a closed subspace lies in that subspace.
   - (ii) If $K$ is bounded, every sequence in $K$ has a subsequence converging weakly to a point of $K$. In particular this holds for $\{x \in H : \lVert x \rVert \le 1\}$.
5. (Weak convergence of the whole sequence) Let $(x_n)$ be a bounded sequence in $H$ and $x \in H$. If every weakly convergent subsequence of $(x_n)$ has weak limit $x$, then $(x_n)$ converges weakly to $x$.
:::

## 직관

유한차원에서는 유계인 수열에서 언제나 수렴하는 부분수열을 뽑을 수 있습니다. 무한차원에서는 정규직교 수열처럼 서로 멀찍이 떨어진 채 유계인 수열이 있어 이것이 깨집니다. 그러나 약한 수렴으로 눈을 낮추면 다시 성립합니다.

방향을 하나 정하면 그림자 $\langle x_n, y \rangle$는 유계인 수의 열이므로 수렴하는 부분수열이 있습니다. 둘째 방향에서는 그 부분수열에서 다시 뽑고, 셋째 방향에서는 또 거기서 뽑습니다. 이렇게 끝없이 뽑으면 남는 것이 없을 것 같지만, $j$번째 단계의 $j$번째 항만 모으면 모든 방향에서 수렴하는 수열 하나가 남습니다.

볼 방향은 수열 자신의 벡터 $x_1, x_2, \dots$면 충분합니다. 이 벡터들 모두와 수직인 방향에서는 그림자가 늘 $0$이기 때문입니다. 그래서 공간이 아무리 커도 방향은 자연수로 번호를 붙일 수 있습니다.

단계마다 부분수열을 하나 "고르는" 일을 끝없이 되풀이하면 의존 선택이 필요합니다. 여기서는 어느 부분수열을 쓸지를 식으로 정해 두었으므로 고르는 일이 없습니다.

## 증명

:::idea
상극한 가까이에 드는 항은 얼마든지 뒤에도 있으므로, 그 가운데 번호가 가장 작은 것을 차례로 잡는다. 나머지는 재귀 정리와 약한 수렴의 판정이다.
:::

:::hint
(1)에서 $a_n = \sup\{\alpha_q : q \ge n\}$이라 하면 $a_n$은 $L$로 수렴하고 $L \le a_n$이다. $a_n$에 가까운 항을 보라.
:::

:::hint
(2)에서 $j \ge k$이면 $r(j)$는 $r_k$의 값이고, 그 자리는 $j$번째이거나 그 뒤이다.
:::

:::hint
(4)의 (i)에서는 $w = \operatorname{near}_K(x)$에 대한 부등식 $\operatorname{Re}\langle x - w, x_n - w \rangle \le 0$의 극한을 보라.
:::

:::proof
**(1).** $\alpha$가 유계인 실수열이라 하자. $\delta > 0$과 자연수 $m$에 대하여 $q > m$이고 $|\alpha_q - L| < \delta$인 $q$가 있음을 보인다. $a_n = \sup\{\alpha_q : q \ge n\}$이라 하면 상극한과 하극한의 (4)에 의해 $(a_n)$은 $L$로 수렴하고 $L \le a_n$이다. $n > m$이고 $a_n < L + \delta$인 $n$을 잡자. $L - \delta < a_n$이므로 상한의 정의에 의해 $q \ge n$이고 $\alpha_q > L - \delta$인 $q$가 있고, $\alpha_q \le a_n < L + \delta$이다. 그러므로 정의의 집합들은 모두 공집합이 아니고 최솟값이 있다. $q > p$이고 $|\alpha_q - L| < \frac{1}{j+1}$인 가장 작은 $q$를 $g(j, p)$라 하면 $g(j, p) > p$이므로 [[recursion-theorem|재귀 정리]]의 (4)에 의해 $\mathsf{p}[\alpha]$는 정확히 하나로 정해진 순증가 함수, 곧 첨자열이다. $j$번째 항과 $L$의 거리는 $\frac{1}{j}$보다 작으므로 부분수열은 $L$로 수렴한다.

$\alpha$가 복소수열이면 $\mathsf{p}'$과 $\mathsf{p}''$은 첨자열이고 합성도 첨자열이다(부분수열의 (5)). $(\operatorname{Re} \alpha) \circ \mathsf{p}'$은 수렴하므로 그 부분수열 $(\operatorname{Re} \alpha) \circ \mathsf{p}' \circ \mathsf{p}''$도 수렴하고, $(\operatorname{Im} \alpha) \circ \mathsf{p}' \circ \mathsf{p}''$은 $\mathsf{p}''$의 정의에 의해 수렴한다. [[convergence-of-complex-sequences|복소수열의 수렴]]의 (3)에 의해 $\alpha \circ \mathsf{p}[\alpha]$는 수렴한다.

**(2).** 첨자열 전체의 집합 위에서 $r$을 $r \circ \mathsf{p}[\alpha_k \circ r]$로 보내는 함수를 $k$마다 쓰는 것이므로, 재귀 정리에 의해 $r_0, r_1, r_2, \dots$가 정해진다. $\alpha_k \circ r_{k-1}$은 유계인 수열의 부분수열이므로 유계이다. $r_k$는 모두 첨자열이고 (1)에 의해 $\alpha_k \circ r_k$는 수렴한다.

자연수 $j \ge k$에 대하여 $r_j = r_k \circ q$인 첨자열 $q$가 있다. $j = k$이면 $q$는 항등함수이고, $r_{j+1} = r_j \circ \mathsf{p}[\alpha_{j+1} \circ r_j]$이므로 귀납법으로 따라온다. 첨자열 $q$는 $q(j) \ge j$를 만족한다(부분수열의 (1)). 이것을 $r_{j+1}$과 $r_j$에 쓰면
$$
\begin{aligned}
r(j + 1) &= r_{j+1}(j + 1) \\
&\ge r_j(j + 1) > r_j(j) = r(j)
\end{aligned}
$$
이므로 $r$은 첨자열이다. $k$를 고정하고 $\alpha_k \circ r_k$의 극한을 $\lambda$라 하자. $\varepsilon > 0$이면 $m \ge m_0$일 때 $|\alpha_k(r_k(m)) - \lambda| < \varepsilon$인 자연수 $m_0$이 있다. $j \ge \max\{k, m_0\}$이면 $r(j) = r_k(q(j))$이고 $q(j) \ge j \ge m_0$이므로 $|\alpha_k(r(j)) - \lambda| < \varepsilon$이다. 그러므로 $\alpha_k \circ r$은 $\lambda$로 수렴한다.

**(3).** $|\langle x_n, x_k \rangle| \le B^2$이므로 (2)를 쓸 수 있다. $A = \{x_k : k \in \mathbb{N}\}$, $S = A \cup A^\perp$라 하자. $s \in A$이면 $(\langle x_{r(j)}, s \rangle)$은 (2)에 의해 수렴하고, $s \in A^\perp$이면 모든 항이 $0$이다. $z \in S^\perp$이면 $z \in A^\perp$이고 $z$는 $A^\perp$의 모든 원소와 직교하므로 $\langle z, z \rangle = 0$이다. 곧 $S^\perp = \{0_H\}$이고, 힐베르트 공간의 직교분해의 (5)에 의해 $\operatorname{span}_{\mathbb{K}} S$는 조밀하다. 힐베르트 공간의 약한 수렴의 (4)의 (ii)에 의해 $(x_{r(j)})$는 어떤 $x$로 약하게 수렴하고 $\lVert x \rVert \le B$이다. $y \in A^\perp$이면 $\langle x, y \rangle$는 $0$의 극한이므로 $0$이다. 따라서 $x \in (A^\perp)^\perp$이고, 이것은 직교분해의 (4)에 의해 $\operatorname{span}_{\mathbb{K}} A$의 폐포이다.

**(4).** (i) $(x_n)$이 $K$의 수열이고 $x$로 약하게 수렴한다고 하자. $w = \operatorname{near}_K(x)$라 하면 힐베르트 공간의 가장 가까운 점의 (3)에 의해 모든 $n$에서 $\operatorname{Re} \langle x - w, x_n - w \rangle \le 0$이다. $\langle x_n - w, x - w \rangle$는 $\langle x - w, x - w \rangle$로 수렴하고 켤레의 실수부는 같으므로 $\lVert x - w \rVert^2 \le 0$이다. 따라서 $x = w \in K$이다. 닫힌 부분공간은 공집합이 아닌 닫힌 볼록집합이다.

(ii) (3)에 의해 약하게 수렴하는 부분수열이 있고, (i)에 의해 약한 극한은 $K$에 든다. 닫힌 단위 공은 공집합이 아니고 유계이며 닫힌 볼록집합이다.

**(5).** 귀류법. $(x_n)$이 $x$로 약하게 수렴하지 않는다고 하자. 그러면 $y \in H$와 $\varepsilon > 0$이 있어, 자연수 $m$마다 $q > m$이고 $|\langle x_q - x, y \rangle| \ge \varepsilon$인 $q$가 있다. 이런 $q$ 가운데 가장 작은 것을 차례로 잡으면 재귀 정리의 (4)에 의해 첨자열 $s$가 정해지고, 모든 $j$에서 $|\langle x_{s(j)} - x, y \rangle| \ge \varepsilon$이다. (3)에 의해 $(x_{s(j)})$는 약하게 수렴하는 부분수열을 갖는다. 그것은 $(x_n)$의 부분수열이므로 가정에 의해 약한 극한이 $x$이다. 그러나 모든 항에서 $|\langle x_{s(j)} - x, y \rangle| \ge \varepsilon$이므로 모순이다.
:::

## 예시와 반례

:::example[부호가 번갈아 바뀌는 성분이 있는 수열]
$\ell^2(\mathbb{N})$에서 $x_n = (-1)^n e_1 + e_n$이라 합시다. $n \ge 2$이면 노름은 $\sqrt{2}$이고 $x_1 = 0$입니다. (3)의 첨자열 $r$의 처음 여섯 값은 $1, 6, 8, 12, 14, 18$입니다. $\langle x_n, x_2 \rangle$는 $n \ge 3$에서 $(-1)^n$이고 상극한은 $1$이므로, 둘째 단계부터 $r_k$의 값은 모두 짝수입니다. 부분수열은 $e_1$로 약하게 수렴합니다. 홀수 번호만 모은 부분수열은 $-e_1$로 약하게 수렴하므로, 약하게 수렴하는 부분수열의 극한은 하나가 아닙니다.
:::

:::example[(5)를 써서 약한 수렴 보이기]
유계인 수열 $(x_n)$이 있고, $\operatorname{span}_{\mathbb{K}} D$가 조밀한 $D \subseteq H$의 모든 $y$에서 $\langle x_n, y \rangle$가 $0$으로 수렴한다고 합시다. $(x_n)$의 약하게 수렴하는 부분수열의 약한 극한 $z$는 모든 $y \in D$에서 $\langle z, y \rangle = 0$이므로 $z = 0_H$입니다. (5)에 의해 $(x_n)$이 $0_H$로 약하게 수렴합니다.
:::

:::counterexample[단위 구면]
$\ell^2(\mathbb{N})$의 $\{x : \lVert x \rVert = 1\}$은 유계인 닫힌집합이지만 볼록집합이 아닙니다. 그 안의 수열 $(e_n)$은 $0$으로 약하게 수렴하고 $0$은 이 집합에 들지 않습니다. (4)에서 볼록이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[완비가 아닌 내적공간의 유계 수열]
$V = \mathrm{c}_{00}(\mathbb{N})$에 $\ell^2(\mathbb{N})$의 내적을 주고 약한 수렴의 정의를 그대로 옮겨 써 봅시다. $x_n = \sum_{k=1}^{n} 2^{-k} e_k$는 유계인 수열이지만, 부분수열이 $x \in V$로 약하게 수렴한다면 $e_k$와의 내적을 보아 모든 $k$에서 $x(k) = 2^{-k}$이어야 합니다. 그런 $x$는 $V$에 없습니다. (3)에는 힐베르트 공간이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[(3)의 부분수열이 노름으로 수렴한다고 말할 수 있는가?]
없습니다. $\ell^2(\mathbb{N})$의 $(e_n)$은 유계이지만 서로 다른 두 항의 거리가 언제나 $\sqrt{2}$이므로 노름으로 수렴하는 부분수열이 없습니다. (3)이 주는 것은 $0$으로의 약한 수렴뿐입니다.
:::

:::check[$(x_n)$이 정규직교 집합의 서로 다른 원소를 늘어놓은 수열이면 (3)의 $r$은 무엇인가?]
$\alpha_k$는 $k$번째 항만 $1$이고 나머지가 $0$인 수열이고 상극한은 $0$입니다. $\mathsf{p}$는 $|\alpha_q| < 1$인 번호를 차례로 잡으므로 $1$인 항 하나만 건너뜁니다. 그래서 $r_k(j) = k + j$이고 $r(j) = 2j$입니다.
:::
