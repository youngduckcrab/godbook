---
title: 슈어 성질
title_en: The Schur Property of ℓ¹
aliases: [슈어 정리, ℓ¹ 의 약한 수렴, 미끄러지는 혹 논법, ℓ¹ 에서 약하게 수렴하는 수열, Schur property, Schur's theorem, gliding hump argument, weak convergence in l1]
kind: theorem
field: functional-analysis
msc: ["46B25", "46B45", "46B10"]
level: grad
summary: 절댓값의 합이 유한한 수열의 공간에서는 약하게 수렴하는 수열이 노름으로도 수렴한다. 그러나 약위상은 노름의 위상과 다르므로, 이 공간의 약위상은 수열의 수렴만으로는 알 수 없다. 지수가 1보다 크고 유한한 수열공간과 0으로 가는 수열의 공간은 이 성질을 갖지 않는다.
requires: [weak-and-weak-star-topology, normed-space, lp-space-on-a-set, duals-of-lp-spaces, finitely-supported-and-null-functions, absolutely-summable-scalar-function, well-ordering-principle, recursion-theorem, sequence-in-a-space, closure-by-neighborhoods, well-orderably-separable-space, limit-of-sequence, subsequence]
proof: full
sources:
  - ref: ramesh-weak-topologies
    loc: "2.2절 Theorem 2.31, Remark 2.32 의 (1) (p.13); 연습문제 (3), (5) (p.19)"
    checked: original
    note: "Theorem 2.31 은 (1)의 진술이고 증명은 없다. Remark 2.32 의 (1)은 그 결과로 수열의 수렴만으로 약위상을 나타낼 수 없다고 적는다. 연습문제 (3)은 단위 구면의 약폐포에 영벡터가 든다는 것이고((2)), 연습문제 (5)는 반례 '쌍대공간으로서의 약\\*수렴'과 같은 대상이다."
  - ref: zhou-characterizations-of-reflexive-spaces
    loc: "4.1절 Theorem 4.11 의 뒷부분 (p.24)"
    checked: original
    note: "약한 수렴과 노름 수렴이 같은 바나흐 공간을 슈어 성질을 갖는 공간이라 부른다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], $\ell^p(\mathbb{N})$과 그 노름, 한 점의 함수 $e_n$은 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]], $\mathrm{c}_0(\mathbb{N})$은 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]], 약위상과 약하게 수렴한다는 말은 [[weak-and-weak-star-topology|약위상과 약\*위상]]의 것이다. 다음이 성립한다.

1. (슈어 정리) $\ell^1(\mathbb{N})$의 수열 $(x_n)$이 $x$로 약하게 수렴하면 $\lVert x_n - x \rVert_{\ell^1}$은 $0$으로 수렴한다. 따라서 $\ell^1(\mathbb{N})$의 수열이 $x$로 약하게 수렴하는 것은 정확히 노름으로 $x$에 수렴할 때이다.
2. (위상은 다르다) $\ell^1(\mathbb{N})$의 약위상은 노름의 위상과 다르다. $0$은 $S = \{x \in \ell^1(\mathbb{N}) : \lVert x \rVert_{\ell^1} = 1\}$의 약폐포의 점이지만, $S$의 어떤 수열도 $0$으로 약하게 수렴하지 않는다.
3. (단위벡터의 수열) $\ell^1(\mathbb{N})$에서 수열 $(e_n)$은 약하게 수렴하는 부분수열을 갖지 않는다.
4. (다른 수열공간) $1 < p < \infty$이면 $\ell^p(\mathbb{N})$에서, 또 $\mathrm{c}_0(\mathbb{N})$에서 $(e_n)$은 $0$으로 약하게 수렴하지만 노름으로는 수렴하지 않는다.
:::

:::english
$\mathbb{K}$, normed spaces, $\ell^p(\mathbb{N})$ with its norm, the functions $e_n$ supported at one point, $\mathrm{c}_0(\mathbb{N})$, the weak topology and weak convergence are as in their entries. The following hold.

1. (Schur's theorem) If a sequence $(x_n)$ in $\ell^1(\mathbb{N})$ converges weakly to $x$, then $\lVert x_n - x \rVert_{\ell^1}$ converges to $0$. Hence a sequence in $\ell^1(\mathbb{N})$ converges weakly to $x$ if and only if it converges to $x$ in norm.
2. (The topologies differ) The weak topology of $\ell^1(\mathbb{N})$ differs from the norm topology. The point $0$ lies in the weak closure of $S = \{x \in \ell^1(\mathbb{N}) : \lVert x \rVert_{\ell^1} = 1\}$, but no sequence in $S$ converges weakly to $0$.
3. (The unit vectors) In $\ell^1(\mathbb{N})$ the sequence $(e_n)$ has no weakly convergent subsequence.
4. (Other sequence spaces) For $1 < p < \infty$ the sequence $(e_n)$ converges weakly to $0$ in $\ell^p(\mathbb{N})$, and also in $\mathrm{c}_0(\mathbb{N})$, but it does not converge in norm.
:::

## 직관

$\ell^1(\mathbb{N})$의 원소를 눈금자 위에 쌓은 흙더미로 봅시다. 전체 흙의 양이 노름입니다. 계기는 유계 수열 $y$이고, 자리 $k$의 흙에 $y(k)$를 곱해 모두 더한 값을 가리킵니다. 부호를 자리마다 마음대로 정할 수 있는 계기가 모두 있다는 점이 중요합니다.

흙의 양이 줄지 않으면서 약하게 $0$으로 가는 흙더미의 열이 있다고 해 봅시다. 자리 하나하나의 흙은 사라져야 하므로 더미는 점점 먼 곳으로 밀려납니다. 이렇게 밀려나는 더미들 가운데 서로 거의 겹치지 않는 것들을 차례로 골라냅니다. 그러면 더미마다 그 자리에서 부호를 꼭 맞춘 계기 하나를 만들 수 있습니다. 그 계기는 골라낸 더미들에서 계속 큰 값을 가리키므로 약하게 $0$으로 간다는 것에 어긋납니다. 이것을 미끄러지는 혹 논법이라 합니다.

(2)는 수열만 보고 위상을 판단하면 안 된다는 경고입니다. 수열의 수렴은 두 위상에서 똑같은데 위상은 다릅니다.

## 증명

:::idea
약하게 $0$으로 가지만 노름이 $\varepsilon$ 이상인 항이 무한히 많다고 하고, 거의 겹치지 않는 구간에 몰린 항들을 차례로 골라 부호를 맞춘 유계 수열을 만든다.
:::

:::hint
항 $z_n$의 처음 $m$개의 좌표의 합은 $n$이 크면 작다. 정해진 항 하나의 꼬리의 합은 충분히 먼 곳에서 작다. 두 사실을 번갈아 쓴다.
:::

:::proof
$y \in \ell^\infty(\mathbb{N})$이 주는 유계 범함수 $\varphi_y(x) = \sum_k x(k)y(k)$는 [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 것이다.

**(1).** $z_n = x_n - x$라 하면 $(z_n)$은 $0$으로 약하게 수렴한다. $\varphi_{e_k}$를 보면 모든 $k$에서 $(z_n(k))$가 $0$으로 수렴한다. $(\lVert z_n \rVert_{\ell^1})$이 $0$으로 수렴하지 않는다고 하자. 그러면 $\varepsilon > 0$이 있어 $\lVert z_n \rVert_{\ell^1} \ge \varepsilon$인 $n$이 무한히 많다.

*혹 고르기.* $m_0 = 0$, $n_0 = 0$에서 시작하여 $j = 1, 2, \dots$에서 차례로 다음과 같이 정한다. $n_j$는
$$
\begin{gathered}
n > n_{j-1}, \quad \lVert z_n \rVert_{\ell^1} \ge \varepsilon, \\
\sum_{k \le m_{j-1}} |z_n(k)| \le \frac{\varepsilon}{8}
\end{gathered}
$$
인 가장 작은 자연수 $n$이다. 왼쪽 합은 유한 개의 항의 합이고 항마다 $0$으로 가므로 그런 $n$이 있다. $m_j$는
$$
m > m_{j-1}, \quad \sum_{k > m} |z_{n_j}(k)| \le \frac{\varepsilon}{8}
$$
인 가장 작은 자연수 $m$이다. $z_{n_j} \in \ell^1(\mathbb{N})$이므로 그런 $m$이 있다.

*부호 맞추기.* 자연수 $k$는 $m_{j-1} < k \le m_j$인 $j$를 하나만 갖는다. $z_{n_j}(k) \ne 0$이면 $y(k) = \overline{z_{n_j}(k)}/|z_{n_j}(k)|$, $z_{n_j}(k) = 0$이면 $y(k) = 0$으로 두자. $|y(k)| \le 1$이므로 $y \in \ell^\infty(\mathbb{N})$이다. $I_j = \{k : m_{j-1} < k \le m_j\}$라 하면 $I_j$ 밖에서의 $|z_{n_j}(k)|$의 합은 $\varepsilon/4$ 이하이므로
$$
\begin{aligned}
&|\varphi_y(z_{n_j})| \\
&\quad \ge \sum_{k \in I_j} |z_{n_j}(k)| - \sum_{k \notin I_j} |z_{n_j}(k)| \\
&\quad \ge \lVert z_{n_j} \rVert_{\ell^1} - 2 \cdot \frac{\varepsilon}{4} \ge \frac{\varepsilon}{2}
\end{aligned}
$$
이다. $n_1 < n_2 < \cdots$이므로 $(\varphi_y(z_n))$은 $0$으로 수렴하지 않는다. 이것은 약하게 수렴한다는 것에 어긋난다.

노름으로 수렴하면 약하게 수렴한다는 것은 약위상과 약\*위상의 (3)의 (i)이다.

**(2).** $\ell^1(\mathbb{N})$은 무한차원이므로 약위상과 약\*위상의 (6)의 (ii)에 의해 두 위상이 다르다. [[well-orderably-separable-space|정렬 가분 공간]]의 (6)에 의해 $\ell^1(\mathbb{N})$은 정렬 가분이므로 약위상과 약\*위상의 (7)의 (iii)에 의해 $0$은 $S$의 약폐포의 점이다. $S$의 수열이 $0$으로 약하게 수렴하면 (1)에 의해 노름이 $0$으로 수렴해야 하는데 항의 노름은 모두 $1$이다.

**(3).** 부분수열 $(e_{r(j)})$가 $x$로 약하게 수렴한다고 하자. $k$를 정하면 $r(j) > k$인 $j$에서 $e_{r(j)}(k) = 0$이므로 $x(k) = 0$이다. 곧 $x = 0$이다. (1)에 의해 $\lVert e_{r(j)} \rVert_{\ell^1}$이 $0$으로 수렴해야 하지만 모두 $1$이다.

**(4).** $q$를 $p$의 켤레 지수라 하면 $1 < q < \infty$이고, 수열공간의 유계 범함수의 (3)에 의해 $\ell^p(\mathbb{N})$의 유계 범함수는 $y \in \ell^q(\mathbb{N})$의 $\varphi_y$이다. $\varphi_y(e_n) = y(n)$이고 $\sum_n |y(n)|^q$가 수렴하므로 $y(n)$은 $0$으로 간다. $\mathrm{c}_0(\mathbb{N})$의 유계 범함수는 같은 항목의 (4)에 의해 $y \in \ell^1(\mathbb{N})$이 주고 그 값 $y(n)$도 $0$으로 간다. 두 공간에서 $e_n$의 노름은 $1$이고, 노름으로 수렴하면 극한은 약한 극한 $0$이어야 하므로 노름으로 수렴하지 않는다.
:::

## 예시와 반례

:::example[좌표마다의 수렴으로는 부족하다]
$\ell^1(\mathbb{N})$의 $e_n$은 모든 좌표에서 $0$으로 수렴하지만 약하게는 수렴하지 않습니다. 모든 항이 $1$인 $y \in \ell^\infty(\mathbb{N})$에서 $\varphi_y(e_n) = 1$입니다. (1)의 가정은 좌표만이 아니라 모든 유계 수열 $y$를 시험합니다.
:::

:::example[흩어지는 평균]
처음 $n$개의 좌표가 $1/n$이고 나머지가 $0$인 $x_n \in \ell^1(\mathbb{N})$은 모든 좌표에서 $0$으로 가고 노름은 $1$입니다. 이 수열도 약하게 수렴하지 않습니다. $\ell^p(\mathbb{N})$($1 < p < \infty$)에서 보면 노름이 $n^{1/p - 1}$이므로 $0$으로 수렴합니다.
:::

:::counterexample[쌍대공간으로서의 약\*수렴]
$\ell^1(\mathbb{N})$을 $\mathrm{c}_0(\mathbb{N})$의 쌍대공간으로 보면 $e_n$은 $0$으로 약\*수렴합니다. (1)에서 약하게 수렴한다는 말을 약\*수렴한다는 말로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[증명에서 $(z_n)$의 노름이 유계라는 것을 먼저 보일 필요가 있는가?]
없습니다. 노름이 $\varepsilon$ 이상이라는 것만 썼습니다. 아래쪽 어림 $\lVert z_{n_j} \rVert_{\ell^1} - \varepsilon/2$는 노름이 클수록 커집니다.
:::

:::check[원소가 유한 개인 집합 $I$에서 $\ell^1(I)$에도 (1)이 성립하는가?]
성립합니다. 유한차원이면 약위상이 노름의 위상과 같으므로 수열의 수렴도 같습니다. 이때는 (2)가 성립하지 않습니다.
:::
