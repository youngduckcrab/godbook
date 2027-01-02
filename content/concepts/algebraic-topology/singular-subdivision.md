---
title: 특이 사슬의 세분
title_en: Subdivision of Singular Chains
aliases: [특이 사슬의 세분, 세분 작용소, subdivision operator, barycentric subdivision of singular chains]
kind: lemma
proof: full
field: algebraic-topology
msc: ["55N10"]
level: grad
summary: 표준 단체를 무게중심에서 뿔로 나누는 일을 되풀이해 모든 공간의 특이 사슬을 잘게 나누는 자연스러운 사슬 사상 Sd를 만든다. Sd와 그 거듭제곱은 항등 사슬 사상과 식으로 주어진 사슬 호모토피로 이어지고, 아핀 단체를 한 번 나누면 꼭짓점 사이의 거리가 p/(p+1)배 이하로 줄어든다.
requires: [module, singular-simplex-and-chain-complex, cone-operator-on-convex-sets, chain-homotopy, diameter, norm-in-inner-product-space, barycentric-subdivision, recursion-theorem, triangle-inequality-for-norm]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "12 Subdivision, Proposition 12.1, pp. 33–34; 13 Proof of the Locality Principle, Lemma 13.1, p. 35, Lemma 13.4, p. 36"
    checked: original
    note: "출처의 $ 가 이 항목의 Sd 이고, 정의와 (1)의 귀납은 출처의 것이다. 출처의 T_k 는 ($^{k−1} + … + 1)T 이고 이 항목의 T_m 은 T 를 나중에 쓰는 T(Sd^{m−1} + … + i)이다. 어느 쪽도 같은 경계의 식을 만족하지만, 작은 특이 사슬 정리에서 뒤의 순서가 필요하다. Lemma 13.1 은 아핀 단체의 지름이 꼭짓점 사이의 거리의 최댓값이라는 것을 따로 증명하지 않고 쓴다."
  - ref: isabelle-hol-homology
    loc: "Simplices.thy:1409 (simplicial_subdivision), 1491 (chain_boundary_simplicial_subdivision), 1520 (simplicial_subdivision_shrinks), 1686 (singular_subdivision), 1740 (자연성), 1875 (chain_boundary_singular_subdivision), 1918 (subd), 1952 (subd 의 경계), 2113 (chain_homotopic_singular_subdivision)"
    checked: original
    note: "출처도 아핀 단체의 사슬에서 먼저 세분을 정의하고 특이 사슬로 옮긴다. 1918 행의 subd 가 이 항목의 T 에 해당하고, 1952 행이 그 경계의 식이다. 1520 행은 (3)과 같은 비율 p/(p+1)을 지름이 아니라 좌표 하나하나의 차이에 대하여 말한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$는 정수이며 $X$, $Y$는 위상공간이다. $\Delta^p$, 꼭짓점 $v_i$, 항등함수 $\iota_p$, 아핀 단체 $[w_0, \dots, w_p]$, $f_\sharp$은 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것이고, 뿔 작용소 $\operatorname{cone}_b$는 [[cone-operator-on-convex-sets|볼록집합의 뿔 작용소]]의 것이다. 사슬 호모토피는 [[chain-homotopy|사슬 호모토피]]의 것, 지름 $\operatorname{diam}$은 [[diameter|지름]]의 것, $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|내적공간의 노름]]이다. 실수의 $0$제곱은 밑이 $0$이어도 $1$로 둔다.

**단체가 나온다.** $c \in C_p(X; R)$에서 $\sigma$의 계수가 $0$이 아니면, 곧 $\sigma$가 $c$의 받침에 들면 $\sigma$가 $c$에 **나온다**고 한다.

**세분 작용소.** $p \ge 0$일 때 $b_p = \frac{1}{p + 1}(v_0 + \cdots + v_p) \in \Delta^p$로 둔다. 모든 위상공간 $X$에서 $R$-준동형
$$
\begin{aligned}
&\operatorname{Sd} : C_p(X; R) \to C_p(X; R), \\
&T : C_p(X; R) \to C_{p+1}(X; R)
\end{aligned}
$$
를 $p$에 대한 귀납으로 다음과 같이 정한다. $\sigma \in \operatorname{Sing}_p(X)$에서
$$
\begin{aligned}
\operatorname{Sd}(\sigma) &= \sigma_\sharp(\operatorname{Sd}\iota_p), \\
T(\sigma) &= \sigma_\sharp(T\iota_p)
\end{aligned}
$$
이고, $\operatorname{Sd}\iota_0 = \iota_0$, $T\iota_0 = 0$이며, $p \ge 1$이면 $\Delta^p$의 사슬로서
$$
\begin{aligned}
\operatorname{Sd}\iota_p &= \operatorname{cone}_{b_p}\bigl(\operatorname{Sd}(\partial\iota_p)\bigr), \\
T\iota_p &= \operatorname{cone}_{b_p}\bigl(\operatorname{Sd}\iota_p - \iota_p - T(\partial\iota_p)\bigr)
\end{aligned}
$$
이다. $p < 0$이면 둘 다 영 준동형이다. $\operatorname{Sd}$를 **세분 작용소**(subdivision operator)라 한다. $\operatorname{Sd}^m$은 $\operatorname{Sd}$를 $m$번 합성한 것이고 $\operatorname{Sd}^0$은 항등이다. 정수 $m \ge 0$에 대하여
$$
T_m = \sum_{k=0}^{m-1} T \circ \operatorname{Sd}^k
$$
로 둔다. $T_0 = 0$, $T_1 = T$이다.

[[barycentric-subdivision|무게중심 세분]]의 $\operatorname{Sd} K$는 단체 복합체를 단체 복합체로 바꾸는 것이고 여기의 $\operatorname{Sd}$는 사슬의 준동형이다.

다음이 성립한다.

1. (자연스러운 사슬 사상) $\operatorname{Sd} : C(X; R) \to C(X; R)$는 사슬 사상이고
   $$
   \partial \circ T + T \circ \partial = \operatorname{Sd} - i
   $$
   이다. $i$는 항등 사슬 사상이다. $f : X \to Y$가 연속이면 $f_\sharp \circ \operatorname{Sd} = \operatorname{Sd} \circ f_\sharp$, $f_\sharp \circ T = T \circ f_\sharp$이다.
2. (되풀이) 모든 정수 $m \ge 0$에서
   $$
   \partial \circ T_m + T_m \circ \partial = \operatorname{Sd}^m - i
   $$
   이다. 따라서 $\operatorname{Sd}^m$은 모든 $H_p(X; R)$에 항등함수를 유도한다.
3. (아핀 단체의 크기) $W$가 $\mathbb{R}^N$($N$은 자연수)의 볼록집합이고 $w_0, \dots, w_p \in W$, $p \ge 0$이라 하자.
   - (i) $[w_0, \dots, w_p]$의 상의 지름은 $\max_{i,j} \lVert w_i - w_j \rVert$이다.
   - (ii) $p \ge 1$이고 $b = \frac{1}{p+1}(w_0 + \cdots + w_p)$이면
     $$
     \begin{aligned}
     &\operatorname{Sd}[w_0, \dots, w_p] \\
     &= \operatorname{cone}_b\bigl( \\
     &\qquad \operatorname{Sd}(\partial[w_0, \dots, w_p])\bigr)
     \end{aligned}
     $$
     이다.
   - (iii) $m \ge 0$이면 $\operatorname{Sd}^m[w_0, \dots, w_p]$에 나오는 단체는 모두 아핀 단체이며, 그 상은 $[w_0, \dots, w_p]$의 상에 들고, 그 상의 지름은
     $$
     \Bigl(\frac{p}{p + 1}\Bigr)^m \max_{i,j} \lVert w_i - w_j \rVert
     $$
     이하이다. 특히 $\operatorname{Sd}^m\iota_p$에 나오는 단체의 상의 지름은 $\sqrt{2}\bigl(\frac{p}{p+1}\bigr)^m$ 이하이다.
4. (부분공간) $A \subseteq X$이면 $\operatorname{Sd}$는 $C_p(A; R)$를 $C_p(A; R)$로, $T$와 모든 $T_m$은 $C_p(A; R)$를 $C_{p+1}(A; R)$로 보낸다.
:::

:::english
Let $R$ be a commutative ring with identity, $p$ an integer and $X$, $Y$ topological spaces. The zeroth power of a real number is $1$, also for base $0$.

**Occurrence.** A simplex $\sigma$ **occurs** in $c \in C_p(X; R)$ if its coefficient in $c$ is nonzero.

**The subdivision operator.** For $p \ge 0$ put $b_p = \frac{1}{p + 1}(v_0 + \cdots + v_p) \in \Delta^p$. For all spaces $X$ define $R$-homomorphisms $\operatorname{Sd} : C_p(X; R) \to C_p(X; R)$ and $T : C_p(X; R) \to C_{p+1}(X; R)$ by induction on $p$: for $\sigma \in \operatorname{Sing}_p(X)$, $\operatorname{Sd}(\sigma) = \sigma_\sharp(\operatorname{Sd}\iota_p)$ and $T(\sigma) = \sigma_\sharp(T\iota_p)$, where $\operatorname{Sd}\iota_0 = \iota_0$, $T\iota_0 = 0$, and for $p \ge 1$, as chains of $\Delta^p$, $\operatorname{Sd}\iota_p = \operatorname{cone}_{b_p}(\operatorname{Sd}(\partial\iota_p))$ and $T\iota_p = \operatorname{cone}_{b_p}(\operatorname{Sd}\iota_p - \iota_p - T(\partial\iota_p))$. Both are zero for $p < 0$. $\operatorname{Sd}$ is the **subdivision operator**. Let $\operatorname{Sd}^m$ be its $m$-fold composite, $\operatorname{Sd}^0$ the identity, and $T_m = \sum_{k=0}^{m-1} T \circ \operatorname{Sd}^k$ for integers $m \ge 0$.

The following hold.

1. (Natural chain map) $\operatorname{Sd}$ is a chain map and $\partial \circ T + T \circ \partial = \operatorname{Sd} - i$, where $i$ is the identity. If $f : X \to Y$ is continuous, $f_\sharp \circ \operatorname{Sd} = \operatorname{Sd} \circ f_\sharp$ and $f_\sharp \circ T = T \circ f_\sharp$.
2. (Iteration) $\partial \circ T_m + T_m \circ \partial = \operatorname{Sd}^m - i$ for all $m \ge 0$. Hence $\operatorname{Sd}^m$ induces the identity on every $H_p(X; R)$.
3. (Size of affine simplices) Let $W$ be a convex subset of $\mathbb{R}^N$ and $w_0, \dots, w_p \in W$, $p \ge 0$.
   - (i) The image of $[w_0, \dots, w_p]$ has diameter $\max_{i,j} \lVert w_i - w_j \rVert$.
   - (ii) If $p \ge 1$ and $b = \frac{1}{p+1}(w_0 + \cdots + w_p)$, then $\operatorname{Sd}[w_0, \dots, w_p] = \operatorname{cone}_b(\operatorname{Sd}(\partial[w_0, \dots, w_p]))$.
   - (iii) For $m \ge 0$ every simplex occurring in $\operatorname{Sd}^m[w_0, \dots, w_p]$ is affine, its image lies in the image of $[w_0, \dots, w_p]$, and the diameter of its image is at most $(\frac{p}{p+1})^m \max_{i,j} \lVert w_i - w_j \rVert$. In particular the simplices occurring in $\operatorname{Sd}^m\iota_p$ have images of diameter at most $\sqrt{2}(\frac{p}{p+1})^m$.
4. (Subspaces) If $A \subseteq X$, then $\operatorname{Sd}$ maps $C_p(A; R)$ into $C_p(A; R)$, and $T$ and every $T_m$ map $C_p(A; R)$ into $C_{p+1}(A; R)$.
:::

## 직관

호몰로지를 조각으로 나누어 구하려면 단체가 조각 하나에 들어갈 만큼 작아야 합니다. 그래서 단체를 잘게 나누되 호몰로지류는 바꾸지 않는 방법이 필요합니다. 나누는 방법은 삼각형에서 보던 그대로입니다. 변을 먼저 나누고, 나뉜 변들 위에 무게중심을 꼭짓점으로 하는 뿔을 세웁니다. 이것을 표준 단체에서 한 번 정하면 연속함수로 옮겨 모든 공간의 모든 단체를 나눌 수 있습니다. [[natural-chain-operators|모형 사슬로 정하는 자연스러운 작용소]]의 생각과 같습니다.

$T$는 나누기 전의 단체와 나눈 뒤의 사슬 사이를 채웁니다. $\iota_p$와 $\operatorname{Sd}\iota_p$는 둘레에서 $T(\partial\iota_p)$만큼 어긋나고, 그 어긋남까지 넣으면 닫힌 사슬이 되므로 뿔을 씌워 채웁니다.

뿔의 꼭짓점이 무게중심이어야 하는 까닭은 크기에 있습니다. 무게중심에서 꼭짓점까지의 거리는 가장 긴 변의 $p/(p+1)$배를 넘지 않습니다. 비가 $1$보다 작으므로 되풀이하면 얼마든지 작아집니다.

## 증명

:::idea
모든 것이 $\iota_p$에서의 등식으로 줄어든다. 거기서는 뿔 작용소가 순환을 경계로 만든다는 사실이 귀납의 한 걸음을 준다.
:::

:::hint
$p \ge 1$에서 $y = \operatorname{Sd}\iota_p - \iota_p - T(\partial\iota_p)$의 경계를 아래 차수의 등식으로 계산해 보십시오.
:::

:::hint
$b - w_i$를 $w_j - w_i$들의 합으로 써 보십시오. 항 하나는 $0$입니다.
:::

:::proof
$\Delta^p$는 볼록하므로 $b_p$에 대하여 별 모양이고, $\partial\iota_p$는 $(p-1)$-사슬이므로 정의의 귀납이 뜻을 갖는다([[recursion-theorem|재귀 정리]]). $\iota_p$에서 두 정의가 서로 어긋나지 않는 것은 $(\iota_p)_\sharp$이 항등이기 때문이다.

**(1).** $f_\sharp \circ \sigma_\sharp = (f \circ \sigma)_\sharp$이므로 $f_\sharp(\operatorname{Sd}\sigma) = (f \circ \sigma)_\sharp(\operatorname{Sd}\iota_p) = \operatorname{Sd}(f \circ \sigma)$이고 $T$에서도 같다. 그러므로 나머지 두 등식은 $\iota_p$에서 보이면 $\sigma_\sharp$을 써서 모든 단체에서 성립한다.

*$\operatorname{Sd}$가 사슬 사상이다.* $p$에 대한 귀납으로 $\partial\operatorname{Sd} = \operatorname{Sd}\partial$를 $p$-사슬에서 보인다. $p \le 0$이면 두 쪽이 모두 $0$이다. $p \ge 1$이라 하고 $z = \operatorname{Sd}(\partial\iota_p)$로 두자. $p = 1$이면 $0$-사슬에서 $\operatorname{Sd}$는 항등이므로 $z = \partial\iota_1$이고 그 계수의 합은 $0$이다. $p \ge 2$이면 귀납 가정에 의해 $\partial z = \operatorname{Sd}(\partial\partial\iota_p) = 0$이다. 두 경우 모두 볼록집합의 뿔 작용소의 (3)에 의해 $\partial\operatorname{Sd}\iota_p = \partial\operatorname{cone}_{b_p}(z) = z$이다.

*$T$의 등식.* $p$에 대한 귀납이다. $p < 0$이면 분명하고, $p = 0$이면 $T\iota_0 = 0$, $T(\partial\iota_0) = 0$, $\operatorname{Sd}\iota_0 - \iota_0 = 0$이다. $p \ge 1$이라 하고 $y = \operatorname{Sd}\iota_p - \iota_p - T(\partial\iota_p)$로 두자. 귀납 가정을 $\partial\iota_p$에 쓰면
$$
\begin{aligned}
&\partial T(\partial\iota_p) \\
&= \operatorname{Sd}(\partial\iota_p) - \partial\iota_p - T(\partial\partial\iota_p) \\
&= \partial\operatorname{Sd}\iota_p - \partial\iota_p
\end{aligned}
$$
이므로 $\partial y = 0$이다. $y$는 $p \ge 1$차의 순환이므로 뿔 작용소의 (3)에 의해 $\partial T\iota_p = y$이고, 이것이 구하는 등식이다.

**(2).** $\operatorname{Sd}^k$는 사슬 사상이므로
$$
\begin{aligned}
&\partial T\operatorname{Sd}^k + T\operatorname{Sd}^k\partial \\
&= (\partial T + T\partial)\operatorname{Sd}^k \\
&= \operatorname{Sd}^{k+1} - \operatorname{Sd}^k
\end{aligned}
$$
이다. $k = 0, \dots, m - 1$에서 더하면 이웃한 항이 지워져 구하는 등식이 된다. 뒤의 말은 사슬 호모토피의 (1)의 (i)이다.

**(3).** $\lambda = [w_0, \dots, w_p]$, $d = \max_{i,j}\lVert w_i - w_j \rVert$로 두자.

(i) $x \in \lambda(\Delta^p)$이고 $y \in \mathbb{R}^N$이라 하자. $x = \sum_i t_iw_i$이고 $\sum_i t_i = 1$이므로 [[triangle-inequality-for-norm|노름의 삼각부등식]]에 의해
$$
\begin{aligned}
\lVert x - y \rVert &= \Bigl\lVert \sum_{i=0}^{p} t_i(w_i - y) \Bigr\rVert \\
&\le \max_i \lVert w_i - y \rVert
\end{aligned}
$$
이다. 이것을 (가)라 하자. $y \in \lambda(\Delta^p)$이면 (가)를 한 번 더 써서 $\lVert w_i - y \rVert \le \max_j \lVert w_i - w_j \rVert \le d$이므로 $\lVert x - y \rVert \le d$이다. $w_i$는 모두 $\lambda(\Delta^p)$에 들므로 지름의 (1)과 (2)의 (ii), (iii)에 의해 지름은 $d$이다.

(ii) $\lambda(b_p) = b$이고 모든 $x \in \Delta^p$, $r \in [0, 1]$에서 $\lambda((1 - r)x + rb_p) = (1 - r)\lambda(x) + rb$이다. 뿔 작용소의 (5)에 의해 $\lambda_\sharp \circ \operatorname{cone}_{b_p} = \operatorname{cone}_b \circ \lambda_\sharp$이므로 (1)과 함께
$$
\begin{aligned}
\operatorname{Sd}\lambda &= \lambda_\sharp\operatorname{cone}_{b_p}\bigl(\operatorname{Sd}(\partial\iota_p)\bigr) \\
&= \operatorname{cone}_b\bigl(\operatorname{Sd}(\partial\lambda)\bigr)
\end{aligned}
$$
이다.

(iii) 먼저 $m = 1$일 때를 $p$에 대한 귀납으로 보인다. $p = 0$이면 $\operatorname{Sd}\lambda = \lambda$이고 지름은 $0$이다. $p \ge 1$이라 하자. $\partial\lambda$에 나오는 단체는 $w_0, \dots, w_p$에서 하나를 뺀 열의 아핀 단체이고, 그 꼭짓점 사이의 거리도 $d$ 이하이다. 귀납 가정에 의해 $\operatorname{Sd}(\partial\lambda)$에 나오는 단체는 $u_1, \dots, u_p \in \lambda(\Delta^p)$인 $[u_1, \dots, u_p]$의 꼴이고
$$
\begin{aligned}
\lVert u_j - u_k \rVert &\le \frac{p - 1}{p}\,d \\
&\le \frac{p}{p + 1}\,d
\end{aligned}
$$
이다. 뿔 작용소의 (4)에 의해 $\operatorname{Sd}\lambda$에 나오는 단체는 $[b, u_1, \dots, u_p]$의 꼴이고, $\lambda(\Delta^p)$가 볼록하므로 그 상은 $\lambda(\Delta^p)$에 든다. $i$마다
$$
b - w_i = \frac{1}{p + 1}\sum_{j \ne i}(w_j - w_i)
$$
이고 항이 $p$개이므로 $\lVert b - w_i \rVert \le \frac{p}{p+1}d$이다. (가)에 의해 $\lVert b - u_j \rVert \le \max_i\lVert b - w_i \rVert \le \frac{p}{p+1}d$이다. (i)에 의해 $[b, u_1, \dots, u_p]$의 상의 지름은 $\frac{p}{p+1}d$ 이하이다.

$m = 0$이면 (i)이고, $m \ge 2$이면 $\operatorname{Sd}^m\lambda = \operatorname{Sd}(\operatorname{Sd}^{m-1}\lambda)$이므로 $\operatorname{Sd}^{m-1}\lambda$에 나오는 단체마다 $m = 1$인 경우를 써서 귀납으로 얻는다. $\iota_p = [v_0, \dots, v_p]$이고 $i \ne j$이면 $\lVert v_i - v_j \rVert = \sqrt{2}$이므로 마지막 말이 성립한다.

**(4).** $\sigma(\Delta^p) \subseteq A$이면 $\sigma$를 $\Delta^p \to A$인 함수로 볼 수 있으므로 $\sigma_\sharp$의 값은 $A$의 사슬이다. $\operatorname{Sd}\sigma$와 $T\sigma$가 그런 값이고, $T_m$은 이들의 합성의 합이다.
:::

## 예시와 반례

:::example[선분을 한 번 나누기]
$b = b_1$은 $v_0$과 $v_1$의 가운데 점입니다. $\partial\iota_1 = v_1 - v_0$이므로
$$
\operatorname{Sd}\iota_1 = [b, v_1] - [b, v_0]
$$
입니다. $T(\partial\iota_1) = 0$이므로
$$
\begin{aligned}
T\iota_1 &= \operatorname{cone}_b\bigl([b, v_1] - [b, v_0] \\
&\qquad - [v_0, v_1]\bigr) \\
&= [b, b, v_1] - [b, b, v_0] \\
&\quad - [b, v_0, v_1]
\end{aligned}
$$
입니다. 경계를 구하면 첫째와 둘째에서 나오는 $[b, b]$가 서로 지워지고, 셋째에서 $[b, v_1] - [b, v_0] - [v_0, v_1]$이 남아 $\operatorname{Sd}\iota_1 - \iota_1$과 같습니다. 세 삼각형은 모두 선분 위에 납작하게 눌려 있지만 사슬로는 $0$이 아닙니다.
:::

:::counterexample[T와 Sd는 맞바꿀 수 없다]
$T(\operatorname{Sd}\iota_1)$에 나오는 단체는 첫 꼭짓점이 $b$와 $v_1$의 가운데 점이거나 $b$와 $v_0$의 가운데 점입니다. 한편 $\operatorname{Sd}[b, b, v_1]$은 $\operatorname{Sd}[b, v_1] - \operatorname{Sd}[b, v_1] + \operatorname{Sd}[b, b]$에 뿔을 씌운 것이고 $\operatorname{Sd}[b, b] = [b, b] - [b, b] = 0$이므로 $0$입니다. $[b, b, v_0]$에서도 같습니다. 따라서 $\operatorname{Sd}(T\iota_1) = -\operatorname{Sd}[b, v_0, v_1]$이고, $b$, $v_0$, $v_1$의 무게중심은 $b$이므로 여기에 나오는 단체는 첫 꼭짓점이 모두 $b$입니다. 두 사슬은 $0$이 아니고 함께 나오는 단체가 없으므로 다릅니다. 그래서 $T_m$을 정할 때 $T$와 $\operatorname{Sd}$의 순서를 밝혀야 합니다.
:::

## 확인 질문

:::check[상수 단체의 세분]
모든 값이 $x \in X$인 $1$-단체 $c$에 대하여 $\operatorname{Sd}(c)$는 무엇입니까?

---

$0$입니다. $\operatorname{Sd}(c) = c_\sharp([b, v_1] - [b, v_0])$이고 두 단체 모두 모든 값이 $x$인 $1$-단체로 가서 서로 지워집니다. 이처럼 $\operatorname{Sd}$는 단사가 아닙니다. $c$는 $1$-순환이고, (2)와 함께 보면 $c$가 경계라는 것도 나옵니다.
:::

:::check[몇 번 나누어야 하는가?]
$\operatorname{Sd}^m\iota_1$에 나오는 단체의 상의 지름이 모두 $\frac{1}{10}$보다 작으려면 $m$이 얼마이면 충분합니까?

---

$4$이면 충분합니다. (3)의 (iii)에 의해 지름은 $\sqrt{2} \cdot 2^{-m}$ 이하이고, $m = 4$이면 $\frac{\sqrt{2}}{16} < \frac{1}{10}$입니다. $m = 3$이면 $\frac{\sqrt{2}}{8} > \frac{1}{10}$이고, 선분에서는 길이가 실제로 반씩 줄어드므로 $3$번으로는 모자랍니다.
:::
