---
title: 힐베르트 공간의 약한 수렴
title_en: Weak Convergence in a Hilbert Space
aliases: [약수렴, 약한 극한, 노름의 하반연속성, weak convergence, weak limit, weak lower semicontinuity of the norm]
kind: definition
field: functional-analysis
msc: ["46C05", "46B10"]
level: undergrad
summary: 모든 벡터와의 내적이 수렴한다는 것으로 힐베르트 공간의 약한 수렴을 정의한다. 노름 수렴이면 약하게 수렴하고 거꾸로는 노름까지 수렴할 때 성립한다. 극한의 노름의 어림, 유계인 수열을 생성이 조밀한 집합에서만 확인하는 판정, 유한차원에서의 일치, 서로 다른 항으로 된 정규직교 수열의 예를 증명한다.
requires: [normed-space, hilbert-space, orthonormal-family, orthogonal-decomposition-of-a-hilbert-space, riesz-representation-in-hilbert-space, duals-of-lp-spaces, bounded-linear-operator, space-of-bounded-operators, sequence-in-a-space, subsequence, limit-superior-and-inferior, cauchy-sequence, cauchy-sequence-in-metric-space, complete-metric-space, convergence-of-complex-sequences, orthonormal-basis, orthonormal-basis-exists, orthonormal-basis-of-complex-inner-product-space, complex-gram-schmidt-process, lp-space-on-a-set, finitely-supported-and-null-functions, operators-on-sequence-spaces, orthonormal-basis-of-a-hilbert-space, fourier-basis-of-square-integral-completion, dense-subset]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.4.1.1 The weak topology, 약한 수렴의 정의와 Proposition 3.4 (pp.65–66), 식 (3.4.2) (p.66); 2.2.4.2, Theorem 2.9 의 증명 (p.50); 4.1.2 Compact operators: generalities, Theorem 4.1 의 증명 (pp.94–95)"
    checked: original
    note: "출처는 바나흐 공간에서 모든 유계 범함수의 값이 수렴한다는 것으로 정의한다. (1)의 (iii)이 힐베르트 공간에서 두 정의가 같다는 것이다. Proposition 3.4 의 (1)이 (2)의 앞부분이고 (2)가 (3)의 (ii)이다. 식 (3.4.2)가 정규직교 수열의 예이고 (7)이다. 출처는 (3)에 해당하는 것을 노름이 1 인 범함수로 증명하고, 이 항목은 노름이 내적으로 정해진다는 것으로 증명한다. Theorem 2.9 의 증명은 정규직교 집합의 무한 수열과 한 벡터의 내적이 0 으로 간다는 것을 제곱의 합이 유한하다는 데에서 얻고, (7)과 같다. Theorem 4.1 의 증명은 약하게 수렴하는 수열의 상이 약하게 수렴한다는 것을 먼저 보이는데, 그 부분이 (5)이다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "6.0.3 Proposition 의 증명 (p.22)"
    checked: original
    note: "서로 직교하는 단위벡터의 무한 수열은 0 으로 약하게 수렴하므로 노름으로 수렴하는 부분수열이 없다는 것을 괄호 안에 적는다. (7)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라 $\mathbb{K}$와 힐베르트 공간은 [[hilbert-space|힐베르트 공간]]의 것이다. $X$ 위의 유계 범함수, 곧 $\mathscr{L}(X, \mathbb{K})$의 원소는 [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 것이고, $\operatorname{span}_{\mathbb{K}} S$는 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]], 정규직교 집합은 [[orthonormal-family|정규직교 집합과 순서 없는 합]], 첨자열은 [[subsequence|부분수열]], $\liminf$는 [[limit-superior-and-inferior|상극한과 하극한]]의 것이다. 벡터의 수열 $(x_n)$과 첨자열 $r$에 대하여 $j$번째 항이 $x_{r(j)}$인 수열을 $(x_n)$의 부분수열이라 한다. $H$, $H'$은 $\mathbb{K}$ 위의 힐베르트 공간이다.

**약한 수렴.** $H$의 수열 $(x_n)$이 $x \in H$로 **약하게 수렴한다**(converges weakly)는 것은 정확히 모든 $y \in H$에서 스칼라의 수열 $(\langle x_n, y \rangle)$이 $\langle x, y \rangle$로 수렴한다는 것이다. $x$를 $(x_n)$의 **약한 극한**(weak limit)이라 한다. $H$의 거리로 수렴하는 것, 곧 $\lVert x_n - x \rVert$이 $0$으로 수렴하는 것은 이와 구별해 **노름으로 수렴한다**고 한다. 아무 말 없이 "수렴한다"고 하면 노름으로 수렴한다는 뜻이다.

1. (기본 성질)
   - (i) 약한 극한은 많아야 하나이다.
   - (ii) $(x_n)$, $(y_n)$이 $x$, $y$로 약하게 수렴하고 $\alpha \in \mathbb{K}$이면 $(\alpha x_n + y_n)$은 $\alpha x + y$로 약하게 수렴한다. $(x_n)$의 모든 부분수열도 $x$로 약하게 수렴한다.
   - (iii) $(x_n)$이 $x$로 약하게 수렴하는 것은 정확히 $H$ 위의 모든 유계 범함수 $\varphi$에서 $(\varphi(x_n))$이 $\varphi(x)$로 수렴할 때이다.
2. (노름 수렴과의 관계) $(x_n)$이 $x$로 노름으로 수렴하는 것은 정확히, $(x_n)$이 $x$로 약하게 수렴하고 $(\lVert x_n \rVert)$이 $\lVert x \rVert$로 수렴할 때이다.
3. (극한의 노름) $(x_n)$이 $x$로 약하게 수렴한다고 하자.
   - (i) $M \ge 0$이고, 모든 자연수 $k$에 대하여 $n \ge k$이고 $\lVert x_n \rVert \le M$인 자연수 $n$이 있으면 $\lVert x \rVert \le M$이다.
   - (ii) $(\lVert x_n \rVert)$이 유계이면 $\lVert x \rVert \le \liminf_{n \to \infty} \lVert x_n \rVert$이다.
4. (유계인 수열) $B \ge 0$이고 모든 $n$에서 $\lVert x_n \rVert \le B$라 하자.
   - (i) $S \subseteq H$이고 $\operatorname{span}_{\mathbb{K}} S$가 $H$에서 조밀하며 $x \in H$라 하자. 모든 $s \in S$에서 $(\langle x_n, s \rangle)$이 $\langle x, s \rangle$로 수렴하면 $(x_n)$은 $x$로 약하게 수렴한다.
   - (ii) $S \subseteq H$이고 $\operatorname{span}_{\mathbb{K}} S$가 $H$에서 조밀하며 모든 $s \in S$에서 $(\langle x_n, s \rangle)$이 $\mathbb{K}$에서 수렴하면, $(x_n)$이 약하게 수렴하는 $x \in H$가 정확히 하나 있고 $\lVert x \rVert \le B$이다.
   - (iii) $(x_n)$이 $x$로 약하게 수렴하고 $(y_n)$이 $y$로 노름으로 수렴하면 $(\langle x_n, y_n \rangle)$은 $\langle x, y \rangle$로 수렴한다.
5. (유계 작용소) $T \in \mathscr{L}(H, H')$이고 $(x_n)$이 $x$로 약하게 수렴하면 $(Tx_n)$은 $Tx$로 약하게 수렴한다.
6. (유한차원) $H$가 유한차원이면, $(x_n)$이 $x$로 약하게 수렴하는 것은 정확히 노름으로 수렴할 때이다.
7. (정규직교 집합의 서로 다른 항) $E$가 $H$의 정규직교 집합이고 $a : \mathbb{N} \to E$가 단사이면, 수열 $(a(n))$은 $0_H$로 약하게 수렴하고, $m \ne n$이면 $\lVert a(m) - a(n) \rVert = \sqrt{2}$이므로 노름으로 수렴하는 부분수열을 갖지 않는다.
:::

:::english
The scalars $\mathbb{K}$ and Hilbert spaces are as in the entry on Hilbert spaces. Bounded functionals on $X$, that is, elements of $\mathscr{L}(X, \mathbb{K})$, are as in the entry on bounded functionals on sequence spaces, $\operatorname{span}_{\mathbb{K}} S$ is as in the entry on orthogonal decomposition of a Hilbert space, orthonormal sets are as in the entry on orthonormal sets and unordered sums, index sequences are as in the entry on subsequences, and $\liminf$ is as in the entry on limit superior and inferior. For a sequence $(x_n)$ of vectors and an index sequence $r$, the sequence with $j$th term $x_{r(j)}$ is called a subsequence of $(x_n)$. Let $H$, $H'$ be Hilbert spaces over $\mathbb{K}$.

**Weak convergence.** A sequence $(x_n)$ in $H$ **converges weakly** to $x \in H$ exactly when, for every $y \in H$, the sequence of scalars $(\langle x_n, y \rangle)$ converges to $\langle x, y \rangle$. We call $x$ the **weak limit** of $(x_n)$. Convergence for the metric of $H$, that is, convergence of $\lVert x_n - x \rVert$ to $0$, is distinguished from this by saying that $(x_n)$ **converges in norm**. "Converges" without further words means convergence in norm.

1. (Basic properties)
   - (i) There is at most one weak limit.
   - (ii) If $(x_n)$, $(y_n)$ converge weakly to $x$, $y$ and $\alpha \in \mathbb{K}$, then $(\alpha x_n + y_n)$ converges weakly to $\alpha x + y$. Every subsequence of $(x_n)$ also converges weakly to $x$.
   - (iii) $(x_n)$ converges weakly to $x$ exactly when $(\varphi(x_n))$ converges to $\varphi(x)$ for every bounded functional $\varphi$ on $H$.
2. (Relation to convergence in norm) $(x_n)$ converges in norm to $x$ exactly when $(x_n)$ converges weakly to $x$ and $(\lVert x_n \rVert)$ converges to $\lVert x \rVert$.
3. (The norm of the limit) Let $(x_n)$ converge weakly to $x$.
   - (i) If $M \ge 0$ and for every positive integer $k$ there is a positive integer $n \ge k$ with $\lVert x_n \rVert \le M$, then $\lVert x \rVert \le M$.
   - (ii) If $(\lVert x_n \rVert)$ is bounded, then $\lVert x \rVert \le \liminf_{n \to \infty} \lVert x_n \rVert$.
4. (Bounded sequences) Let $B \ge 0$ and $\lVert x_n \rVert \le B$ for all $n$.
   - (i) Let $S \subseteq H$ be such that $\operatorname{span}_{\mathbb{K}} S$ is dense in $H$, and let $x \in H$. If $(\langle x_n, s \rangle)$ converges to $\langle x, s \rangle$ for all $s \in S$, then $(x_n)$ converges weakly to $x$.
   - (ii) Let $S \subseteq H$ be such that $\operatorname{span}_{\mathbb{K}} S$ is dense in $H$. If $(\langle x_n, s \rangle)$ converges in $\mathbb{K}$ for all $s \in S$, then there is exactly one $x \in H$ to which $(x_n)$ converges weakly, and $\lVert x \rVert \le B$.
   - (iii) If $(x_n)$ converges weakly to $x$ and $(y_n)$ converges in norm to $y$, then $(\langle x_n, y_n \rangle)$ converges to $\langle x, y \rangle$.
5. (Bounded operators) If $T \in \mathscr{L}(H, H')$ and $(x_n)$ converges weakly to $x$, then $(Tx_n)$ converges weakly to $Tx$.
6. (Finite dimension) If $H$ is finite-dimensional, then $(x_n)$ converges weakly to $x$ exactly when it converges in norm to $x$.
7. (Distinct terms of an orthonormal set) If $E$ is an orthonormal set in $H$ and $a : \mathbb{N} \to E$ is injective, then the sequence $(a(n))$ converges weakly to $0_H$. If $m \ne n$, then $\lVert a(m) - a(n) \rVert = \sqrt{2}$, so it has no subsequence converging in norm.
:::

## 직관

내적 $\langle x_n, y \rangle$는 $y$ 방향으로 비춘 그림자입니다. 약한 수렴은 방향을 하나 정할 때마다 그림자가 다가간다는 말이고, 얼마나 빨리 다가가는지는 방향마다 달라도 됩니다. 노름 수렴은 벡터 전체가 다가간다는 말입니다.

무한차원에서는 이 둘이 갈라집니다. 정규직교 수열은 길이 $1$을 그대로 지닌 채 늘 새로운 방향으로 달아납니다. 어느 방향을 정해 놓고 보아도 결국 그림자는 $0$에 가까워지지만, 벡터 자신은 $0$에서 거리 $1$만큼 떨어져 있습니다. 그래서 약한 극한에서는 길이가 줄어들 수 있고, (3)은 길이가 늘어나지는 않는다고 말합니다. (2)는 길이가 줄지 않았다면 사실은 노름으로 수렴한 것이라고 말합니다.

(3)의 (ii)와 (4)에서는 수열이 유계라는 것을 가정으로 적었습니다. 유계라는 것을 알면 방향을 모두 볼 필요 없이, 생성이 조밀한 방향들만 확인하면 됩니다.

## 증명

:::idea
모두 정의에 알맞은 $y$를 넣는 일이다. (4)는 $y$를 생성의 원소로 어림하고 유계성으로 차이를 누른다. (4)의 (ii)에서 극한 벡터는 리스 표현 정리가 준다.
:::

:::hint
(2)의 거꾸로 방향에서는 $\lVert x_n - x \rVert^2$을 전개하라.
:::

:::hint
(3)의 (i)에서는 $|\langle x, y \rangle| \le M \lVert y \rVert$임을 보이고 노름이 내적의 최댓값이라는 것을 쓰라.
:::

:::hint
(7)에서는 베셀 부등식에서 나온 사실, 곧 $|\langle y, u \rangle| \ge r$인 $u \in E$가 유한 개라는 것을 쓰라.
:::

:::proof
**(1).** (i) $x$, $x'$이 모두 약한 극한이면 모든 $y$에서 $\langle x - x', y \rangle = 0$이다. $y = x - x'$으로 두면 $x = x'$이다. (ii) 스칼라 수열의 극한의 선형성과, 수렴하는 스칼라 수열의 부분수열이 같은 극한으로 수렴한다는 것이다. (iii) $y \in H$마다 $z$를 $\langle z, y \rangle$로 보내는 사상은 유계 범함수이고, [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (2)에 의해 모든 유계 범함수가 이 꼴이다.

**(2).** $x_n$이 $x$로 노름으로 수렴하면 $|\langle x_n - x, y \rangle| \le \lVert x_n - x \rVert\, \lVert y \rVert$이고 $\bigl|\lVert x_n \rVert - \lVert x \rVert\bigr| \le \lVert x_n - x \rVert$이므로 두 조건이 성립한다. 거꾸로 두 조건이 성립하면
$$
\begin{aligned}
\lVert x_n - x \rVert^2 &= \lVert x_n \rVert^2 + \lVert x \rVert^2 \\
&\quad - 2 \operatorname{Re} \langle x_n, x \rangle
\end{aligned}
$$
의 오른쪽은 $\lVert x \rVert^2 + \lVert x \rVert^2 - 2\lVert x \rVert^2 = 0$으로 수렴한다($\mathbb{K} = \mathbb{R}$이면 $\operatorname{Re}$를 지운다).

**(3).** (i) $y \in H$와 $\varepsilon > 0$을 잡자. $n \ge k$이면 $|\langle x_n - x, y \rangle| < \varepsilon$인 $k$가 있고, $n \ge k$이며 $\lVert x_n \rVert \le M$인 $n$이 있다. 그러면 $|\langle x, y \rangle| \le |\langle x_n, y \rangle| + \varepsilon \le M \lVert y \rVert + \varepsilon$이다. $\varepsilon$은 임의의 양수이므로 $|\langle x, y \rangle| \le M \lVert y \rVert$이고, 힐베르트 공간의 (6)에 의해 $\lVert x \rVert \le M$이다.

(ii) $l = \liminf_{n \to \infty} \lVert x_n \rVert$이고 $\varepsilon > 0$이라 하자. 자연수 $k$마다 상극한과 하극한의 (4)에 의해 $\inf\{\lVert x_n \rVert : n \ge k\} \le l < l + \varepsilon$이므로 $n \ge k$이고 $\lVert x_n \rVert \le l + \varepsilon$인 $n$이 있다. (i)에 의해 $\lVert x \rVert \le l + \varepsilon$이고, $\varepsilon$은 임의의 양수이므로 $\lVert x \rVert \le l$이다.

**(4).** $D = \operatorname{span}_{\mathbb{K}} S$라 하자. 내적은 둘째 자리에 대하여 더하기를 지키고 스칼라를 켤레로 내보내므로, (i)과 (ii)의 가정은 $S$를 $D$로 바꾸어도 성립한다.

(i) $y \in H$와 $\varepsilon > 0$을 잡고 $\lVert y - d \rVert < \varepsilon$인 $d \in D$를 잡자. 모든 $n$에서
$$
\begin{aligned}
|\langle x_n - x, y \rangle| &\le |\langle x_n - x, d \rangle| \\
&\quad + (B + \lVert x \rVert)\, \varepsilon
\end{aligned}
$$
이고 첫 항은 충분히 큰 모든 $n$에서 $\varepsilon$보다 작다. $\varepsilon$은 임의의 양수이므로 $\langle x_n, y \rangle$는 $\langle x, y \rangle$로 수렴한다.

(ii) $y \in H$라 하자. $\varepsilon > 0$이고 $d \in D$가 $\lVert y - d \rVert < \varepsilon$을 만족하면
$$
\begin{aligned}
|\langle x_n - x_m, y \rangle| &\le |\langle x_n - x_m, d \rangle| \\
&\quad + 2B\varepsilon
\end{aligned}
$$
이고, 첫 항은 충분히 큰 모든 $m$, $n$에서 $\varepsilon$보다 작다. 따라서 $(\langle x_n, y \rangle)$은 $\mathbb{K}$의 코시 수열이고 수렴한다. $\varphi(y)$를 $\overline{\langle x_n, y \rangle} = \langle y, x_n \rangle$의 극한이라 하자. $\varphi$는 선형이고 $|\varphi(y)| \le B \lVert y \rVert$이므로 유계 범함수이고 노름은 $B$ 이하이다. 힐베르트 공간의 리스 표현 정리의 (2)에 의해 모든 $y$에서 $\varphi(y) = \langle y, x \rangle$인 $x \in H$가 정확히 하나 있고 $\lVert x \rVert \le B$이다. 켤레를 취하면 $\langle x_n, y \rangle$는 $\langle x, y \rangle$로 수렴한다. 약한 극한은 (1)의 (i)에 의해 하나뿐이다.

(iii) $\langle x_n, y_n \rangle - \langle x, y \rangle = \langle x_n, y_n - y \rangle + \langle x_n - x, y \rangle$이고, 첫 항의 절댓값은 $B \lVert y_n - y \rVert$ 이하이다.

**(5).** $y \in H'$이면 $z$를 $\langle Tz, y \rangle$로 보내는 사상은 $H$ 위의 유계 범함수이다. (1)의 (iii)을 쓴다.

**(6).** 노름 수렴이면 (2)에 의해 약하게 수렴한다. 거꾸로 $(x_n)$이 $x$로 약하게 수렴한다고 하자. $H$의 정규직교 기저인 열 $b_1, \dots, b_d$를 잡으면([[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (1), [[complex-gram-schmidt-process|복소 그람–슈미트 과정]]의 (6))
$$
\lVert x_n - x \rVert^2 = \sum_{k=1}^{d} |\langle x_n - x, b_k \rangle|^2
$$
이고([[orthonormal-basis|내적공간의 정규직교 기저]]의 (3), [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]]의 (3)), 유한 개의 항이 모두 $0$으로 수렴한다. $d = 0$이면 모든 항이 $0_H$이다.

**(7).** $y \in H$와 $\varepsilon > 0$을 잡자. 정규직교 집합과 순서 없는 합의 (3)의 (iii)에 의해 $|\langle y, u \rangle| \ge \varepsilon$인 $u \in E$는 유한 개이고, $a$는 단사이므로 $|\langle y, a(n) \rangle| \ge \varepsilon$인 $n$도 유한 개이다. 따라서 $\langle a(n), y \rangle$는 $0$으로 수렴한다. 거리의 식은 그 항목의 (2)의 (ii)이다. 부분수열의 서로 다른 두 항의 거리는 언제나 $\sqrt{2}$이므로 부분수열은 코시 수열이 아니고, 노름으로 수렴하지 않는다.
:::

## 예시와 반례

:::example[ℓ² 의 유계인 수열과 좌표마다의 수렴]
$\ell^2(\mathbb{N})$에서 $\{e_k : k \in \mathbb{N}\}$의 생성은 조밀합니다. (4)의 (i)에 의해, 유계인 수열 $(x_n)$이 $x$로 약하게 수렴하는 것은 모든 좌표 $k$에서 $x_n(k)$가 $x(k)$로 수렴하는 것과 같습니다. 예를 들어 $x_n = e_1 + \frac{1}{\sqrt{n}}(e_{n+1} + \dots + e_{2n})$은 $e_1$로 약하게 수렴합니다. $\lVert x_n \rVert = \sqrt{2}$이고 극한의 노름은 $1$이므로 (3)의 부등식에서 등호가 성립하지 않습니다.
:::

:::example[오른쪽 밀기를 되풀이하기]
[[operators-on-sequence-spaces|수열공간 위의 작용소]]의 오른쪽 밀기 $\mathsf{S}_{+}$와 $x \in \ell^2(\mathbb{N})$에 대하여 $x_n = \mathsf{S}_{+}^n x$라 합시다. $\lVert x_n \rVert = \lVert x \rVert$이고 $n \ge k$이면 $x_n(k) = 0$이므로 $(x_n)$은 $0$으로 약하게 수렴합니다. $x \ne 0$이면 노름으로는 수렴하지 않습니다.
:::

:::example[점점 빠르게 진동하는 파동]
[[fourier-basis-of-square-integral-completion|𝐋² 의 푸리에 기저]]의 $v_n$에서 $n = 1, 2, \dots$인 것을 차례로 늘어놓은 수열은 (7)에 의해 $0$으로 약하게 수렴합니다. 연속함수 $f$에 대해서는 $\int_{-\pi}^{\pi} f(x) \exp(-inx)\, dx$가 $0$으로 수렴한다는 말입니다. 파동의 노름은 줄지 않지만, 정해진 함수와 곱해 적분하면 솟은 곳과 꺼진 곳이 서로 지웁니다.
:::

:::counterexample[유계가 아니고 좌표마다 0 으로 가는 수열]
$\ell^2(\mathbb{N})$에서 $x_n = n\, e_n$이면 모든 좌표 $k$에서 $x_n(k)$는 $0$으로 수렴합니다. 그러나 $y(k) = \frac{1}{k}$인 $y \in \ell^2(\mathbb{N})$에 대하여 모든 $n$에서 $\langle x_n, y \rangle = 1$이므로 $0$으로 약하게 수렴하지 않습니다. (4)에서 유계라는 가정을 뺄 수 없습니다.
:::

:::counterexample[약하게 수렴하는 두 수열의 내적]
$\ell^2(\mathbb{N})$에서 $x_n = y_n = e_n$이면 둘 다 $0$으로 약하게 수렴하지만 $\langle x_n, y_n \rangle = 1$입니다. (4)의 (iii)에서 한쪽은 노름으로 수렴해야 합니다.
:::

## 확인 질문

:::check[$(x_n)$이 $x$로 약하게 수렴하고 모든 $n$에서 $\lVert x_n \rVert \le \lVert x \rVert$이면 노름으로 수렴하는가?]
그렇습니다. 수열이 유계이므로 (3)의 (ii)에 의해 $\lVert x \rVert \le \liminf_{n \to \infty} \lVert x_n \rVert \le \limsup_{n \to \infty} \lVert x_n \rVert \le \lVert x \rVert$이고, $\lVert x_n \rVert$은 $\lVert x \rVert$로 수렴합니다. (2)를 씁니다.
:::

:::check[$\ell^2(\mathbb{N})$에서 $x_n = \frac{1}{n}(e_1 + \dots + e_n)$은 $0$으로 노름으로 수렴하는가, 약하게만 수렴하는가?]
$\lVert x_n \rVert^2 = \frac{n}{n^2} = \frac{1}{n}$이므로 노름으로 수렴합니다. $\frac{1}{\sqrt{n}}(e_1 + \dots + e_n)$으로 바꾸면 노름이 언제나 $1$이고 좌표마다 $0$으로 가므로 약하게만 수렴합니다.
:::
