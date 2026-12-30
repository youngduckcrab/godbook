---
title: 매끄러운 호모토피
title_en: "Smooth Homotopy"
aliases: ["매끄럽게 호모토픽", "매끄러운 호모토피의 단면", "smooth homotopy", "smoothly homotopic"]
kind: definition
field: low-dimensional-topology
msc: ["57R35", "55P99"]
level: undergrad
summary: "두 매끄러운 사상을 시각과 점에 함께 매끄러운 사상으로 잇는 것을 매끄러운 호모토피라 한다. 매끄럽게 호모토픽이 동치관계라는 것과, 콤팩트 다양체에서 구면으로 가는 매끄러운 사상은 연속 호모토피로 이어지기만 하면 매끄러운 호모토피로도 이어진다는 것을 증명한다."
requires: [smooth-map-on-a-subset, smooth-manifold-in-rn, rn-identifications-and-concatenation, homotopy-of-maps, unit-sphere-in-rn, compact-space, smooth-bump-functions, smooth-approximation-on-compact-sets]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "§1.13, p. 37–38; §2.5, p. 51"
    checked: original
    note: "출처는 유클리드 공간의 열린집합 사이의 매끄러운 사상에 대해 U × [0, 1] 에서 V 로 가는 매끄러운 사상을 매끄러운 호모토피라 하고, 동치관계 가운데 추이성을 시각을 다시 매기는 매끄러운 함수로 보인다. §2.5 는 이 개념들이 다양체 사이의 사상으로 그대로 옮겨진다고 적는다. 이 항목은 다양체 사이의 사상에서 말하고, 시각을 앞에 이어 붙인 부분집합 위의 매끄러운 사상으로 적는다. 구면으로 가는 사상에 관한 (4)와 (5)는 §1.13 에 없다. 그 증명은 연속 사상의 매끄러운 근사와 노름으로 나누기를 쓴다."
  - ref: carbery-brouwer-borsuk-ulam
    loc: "§2.3, p. 5"
    checked: original
    note: "구면 사이의 매끄러운 홀함수 g 에 대하여 g(x) ≠ −x 이면 θg(x) + (1 − θ)x 를 그 노름으로 나눈 식으로 g 와 항등사상을 잇는다. (4)의 (ii)의 호모토피에서 한쪽이 항등사상인 경우와 같은 식이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 사상은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이고, 다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], $te_1 \in \mathbb{R}^1$과 이어 붙인 벡터 $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이다. 연속함수의 호모토피와 호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의 것이다. $N$, $N'$은 자연수이고, $M \subseteq \mathbb{R}^N$과 $P \subseteq \mathbb{R}^{N'}$은 다양체이며 차원은 서로 달라도 된다. $M$은 공집합이어도 된다.
$$
\begin{aligned}
&Z_M = \{te_1 \frown x : \\
&\quad 0 \le t \le 1,\ x \in M\} \subseteq \mathbb{R}^{1+N}
\end{aligned}
$$
으로 쓴다.

**매끄러운 호모토피.** $f, g : M \to P$가 사상이라 하자. 매끄러운 사상 $F : Z_M \to P$가 있어 모든 $x \in M$에서
$$
\begin{aligned}
F(0_{\mathbb{R}^1} \frown x) &= f(x), \\
F(e_1 \frown x) &= g(x)
\end{aligned}
$$
이면 $F$를 $f$에서 $g$로의 **매끄러운 호모토피**(smooth homotopy)라 하고, $f$는 $g$와 **매끄럽게 호모토픽**(smoothly homotopic)이라 한다. $0 \le t \le 1$에서 $h_t(x) = F(te_1 \frown x)$로 정한 $h_t : M \to P$를 $F$의 시각 $t$에서의 **단면**이라 한다.

다음이 성립한다. $f, g : M \to P$는 사상이다.

1. (단면과 연속 호모토피) $F$가 $f$에서 $g$로의 매끄러운 호모토피이면 모든 단면 $h_t$는 매끄럽다. 특히 $f = h_0$과 $g = h_1$은 매끄럽다. 또 $(x, t) \in M \times [0, 1]$에서의 값이 $F(te_1 \frown x)$인 함수는 $f$에서 $g$로의 연속함수의 호모토피이다.
2. (동치관계) 매끄러운 $f$는 $f$와 매끄럽게 호모토픽이다. $f$가 $g$와 매끄럽게 호모토픽이면 $g$는 $f$와 매끄럽게 호모토픽이고, 여기에 더해 $g$가 $h : M \to P$와 매끄럽게 호모토픽이면 $f$는 $h$와 매끄럽게 호모토픽이다.
3. (합성) $M'$, $P'$이 다양체이고 $k : M' \to M$과 $l : P \to P'$이 매끄러우며 $f$가 $g$와 매끄럽게 호모토픽이면, $l \circ f \circ k$는 $l \circ g \circ k$와 매끄럽게 호모토픽이다.
4. (구면으로 가는 사상) $n \ge 0$은 정수이고, $\mathbb{S}^n$과 노름으로 나누는 함수 $\rho : \mathbb{R}^{n+1} - \{0_{\mathbb{R}^{n+1}}\} \to \mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이다.
   - (i) $\rho$는 매끄럽다.
   - (ii) $f, g : M \to \mathbb{S}^n$이 매끄럽고 모든 $x \in M$에서 $g(x) \ne -f(x)$이면 $f$는 $g$와 매끄럽게 호모토픽이다.
   - (iii) $f : M \to \mathbb{S}^n$이 연속이고 $F : M \to \mathbb{R}^{n+1}$이 매끄러우며 모든 $x \in M$에서 $\lVert F(x) - f(x) \rVert < 1$이면, $F$는 영벡터를 값으로 갖지 않고 $\rho \circ F : M \to \mathbb{S}^n$은 매끄러우며, 모든 $x \in M$에서 $\rho(F(x)) \ne -f(x)$이고 $\rho \circ F$는 $f$와 호모토픽이다. $M$이 [[compact-space|콤팩트]]이면 이런 $F$가 있다.
5. (호모토픽이면 매끄럽게 호모토픽) $M$이 콤팩트이고 $n \ge 0$이 정수이며 $f, g : M \to \mathbb{S}^n$이 매끄럽다고 하자. $f$가 $g$와 호모토픽이면 $f$는 $g$와 매끄럽게 호모토픽이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ and $P \subseteq \mathbb{R}^{N'}$ be smooth manifolds, possibly of different dimensions; $M$ may be empty. Put $Z_M = \{te_1 \frown x : 0 \le t \le 1,\ x \in M\} \subseteq \mathbb{R}^{1+N}$.

A smooth map $F : Z_M \to P$ with $F(0_{\mathbb{R}^1} \frown x) = f(x)$ and $F(e_1 \frown x) = g(x)$ for all $x \in M$ is called a **smooth homotopy** from $f$ to $g$, and then $f$ is **smoothly homotopic** to $g$. The maps $h_t(x) = F(te_1 \frown x)$ are its **slices**.

1. If $F$ is a smooth homotopy from $f$ to $g$, then every slice $h_t$ is smooth; in particular $f = h_0$ and $g = h_1$ are smooth. The function $(x, t) \mapsto F(te_1 \frown x)$ on $M \times [0, 1]$ is a homotopy of continuous maps from $f$ to $g$.
2. Every smooth $f$ is smoothly homotopic to itself. If $f$ is smoothly homotopic to $g$, then $g$ is smoothly homotopic to $f$; if moreover $g$ is smoothly homotopic to $h : M \to P$, then $f$ is smoothly homotopic to $h$.
3. If $k : M' \to M$ and $l : P \to P'$ are smooth maps of manifolds and $f$ is smoothly homotopic to $g$, then $l \circ f \circ k$ is smoothly homotopic to $l \circ g \circ k$.
4. Let $n \ge 0$ and $\rho(v) = \lVert v \rVert^{-1}v$ for $v \in \mathbb{R}^{n+1} - \{0\}$.
   - (i) $\rho$ is smooth.
   - (ii) If $f, g : M \to \mathbb{S}^n$ are smooth and $g(x) \ne -f(x)$ for all $x \in M$, then $f$ is smoothly homotopic to $g$.
   - (iii) If $f : M \to \mathbb{S}^n$ is continuous, $F : M \to \mathbb{R}^{n+1}$ is smooth and $\lVert F(x) - f(x) \rVert < 1$ for all $x \in M$, then $F$ never takes the value zero, $\rho \circ F$ is smooth, $\rho(F(x)) \ne -f(x)$ for all $x \in M$, and $\rho \circ F$ is homotopic to $f$. If $M$ is compact, such an $F$ exists.
5. Let $M$ be compact, $n \ge 0$, and let $f, g : M \to \mathbb{S}^n$ be smooth. If $f$ is homotopic to $g$, then $f$ is smoothly homotopic to $g$.
:::

## 직관

$f$에서 $g$로의 매끄러운 호모토피는 사상을 찍은 짧은 영화입니다. 시각 $0$의 화면이 $f$이고 시각 $1$의 화면이 $g$입니다. 화면마다 매끄러울 뿐 아니라 시각이 흐르는 방향으로도 매끄러워야 하므로, 시각과 점을 이어 붙인 집합 $Z_M$ 위의 사상 하나로 정의합니다. $M$이 원이면 $Z_M$은 원기둥의 옆면이고, 그 두 테두리에 $f$와 $g$가 적혀 있습니다.

[[homotopy-of-maps|연속함수의 호모토피]]에서는 시각을 뒤에 두어 $F(x, t)$로 썼습니다. 여기서는 시각을 앞에 두어 $F(te_1 \frown x)$로 씁니다. [[manifold-with-boundary|경계가 있는 다양체]]의 (9)에서 구간과의 곱을 이 순서로 적었기 때문입니다. 순서만 다를 뿐 하는 말은 같습니다.

영화 두 편을 이어 붙일 때는 조심해야 합니다. 두 배로 빠르게 돌린 두 영화를 그대로 이으면 이은 순간에 속도가 갑자기 바뀌어 매끄럽지 않을 수 있습니다. 그래서 첫 영화의 끝과 둘째 영화의 처음에 화면을 잠시 멈추어 둡니다. 멈춘 화면끼리는 매끄럽게 이어집니다.

(5)는 구면으로 가는 사상에서는 연속으로 움직일 수 있으면 매끄럽게도 움직일 수 있다고 말합니다. 연속인 움직임을 아주 가까운 매끄러운 움직임으로 바꾸면 구면에서 조금 벗어나지만, 노름으로 나누어 구면으로 되돌리면 됩니다.

## 증명

:::idea
추이성은 시각을 이음 함수로 다시 매겨, 이어 붙이는 순간의 앞뒤에서 호모토피가 멈추어 있게 하여 보인다. 구면으로 갈 때는 반대쪽 점을 피하는 두 사상을 선분으로 잇고 노름으로 나눈다. (5)는 연속 호모토피 전체를 콤팩트 집합 $Z_M$ 위에서 매끄럽게 근사한 뒤, 두 끝을 (4)의 (ii)로 $f$, $g$와 잇는다.
:::

:::hint
$\sigma$가 $1/3$에서 $2/3$까지의 이음 함수이면, $t$가 $1/2$에 가까울 때 $\sigma(2t)$와 $\sigma(2t - 1)$의 값은 무엇인가?
:::

:::hint
$\lVert F(x) - f(x) \rVert < 1$인데 $\rho(F(x)) = -f(x)$라면 $F(x)$는 $f(x)$의 음수배이다. 그때 두 점 사이의 거리는 얼마인가?
:::

:::proof
**(1).** $t$를 고정하면 $x$를 $te_1 \frown x$로 보내는 사상은 매끄럽다([[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (3), (4)). $h_t$는 이것과 $F$의 합성이므로 매끄럽다. $F$는 연속이고, $(x, t)$를 $te_1 \frown x$로 보내는 함수 $M \times [0, 1] \to Z_M$도 연속이다([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 (v)). 따라서 합성은 연속이고, $t = 0$과 $t = 1$에서 $f$와 $g$이다.

**(2).** $F(te_1 \frown x) = f(x)$로 두면 $F$는 $f$와 선형사상의 제한의 합성이므로 매끄럽고, $f$에서 $f$로의 매끄러운 호모토피이다. $F$가 $f$에서 $g$로의 매끄러운 호모토피이면 $te_1 \frown x$에서의 값이 $F((1 - t)e_1 \frown x)$인 사상은 $g$에서 $f$로의 매끄러운 호모토피이다.

$F$가 $f$에서 $g$로의, $G$가 $g$에서 $h$로의 매끄러운 호모토피라 하자. [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (3)에 의해 $1/3$에서 $2/3$까지의 이음 함수 $\sigma$가 있다. $H : Z_M \to P$를
$$
\begin{aligned}
&H(te_1 \frown x) \\
&= \begin{cases} F(\sigma(2t)e_1 \frown x) & (2t \le 1) \\ G(\sigma(2t - 1)e_1 \frown x) & (2t \ge 1) \end{cases}
\end{aligned}
$$
로 정한다. $t = 1/2$이면 $\sigma(1) = 1$, $\sigma(0) = 0$이므로 두 값은 모두 $g(x)$이다. $1/3 < t \le 1/2$이면 $2t > 2/3$이므로 $\sigma(2t) = 1$이고, $1/2 \le t < 2/3$이면 $2t - 1 < 1/3$이므로 $\sigma(2t - 1) = 0$이다. 따라서 $1/3 < t < 2/3$이면 $H(te_1 \frown x) = g(x)$이다. $Z_M$은 $t < 1/2$인 부분, $1/3 < t < 2/3$인 부분, $t > 1/2$인 부분의 합집합이고, 셋은 $Z_M$에서 열려 있다. $H$는 셋 각각에서 매끄러운 사상의 합성이므로 매끄럽고, 부분집합 위의 매끄러운 사상의 (7)에 의해 $H$는 매끄럽다. $\sigma(0) = 0$이고 $\sigma(1) = 1$이므로 $H(0_{\mathbb{R}^1} \frown x) = f(x)$, $H(e_1 \frown x) = h(x)$이다.

**(3).** $F$가 $f$에서 $g$로의 매끄러운 호모토피이면, $te_1 \frown x'$에서의 값이 $l(F(te_1 \frown k(x')))$인 사상 $Z_{M'} \to P'$은 매끄럽고 $l \circ f \circ k$에서 $l \circ g \circ k$로의 매끄러운 호모토피이다.

**(4).** (i) $v \ne 0_{\mathbb{R}^{n+1}}$에서 $\lVert v \rVert^2 = v_1^2 + \cdots + v_{n+1}^2$은 매끄러운 양수값 함수이고, 양수에서 제곱근은 매끄럽다(부분집합 위의 매끄러운 사상의 (4), (8)). 따라서 $\lVert v \rVert$와 $\lVert v \rVert^{-1}$이 매끄럽고 $\rho$도 매끄럽다.

(ii) [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (3)에 의해 $0 \le t \le 1$이면 $(1 - t)f(x) + tg(x)$는 영벡터가 아니다. 따라서
$$
\begin{aligned}
&F(te_1 \frown x) \\
&= \rho\bigl((1 - t)f(x) + tg(x)\bigr)
\end{aligned}
$$
로 정한 $F : Z_M \to \mathbb{S}^n$은 (i)에 의해 매끄럽다. $\rho$는 $\mathbb{S}^n$의 점을 움직이지 않으므로 $F$는 $f$에서 $g$로의 매끄러운 호모토피이다.

(iii) $F(x) = 0_{\mathbb{R}^{n+1}}$이면 $\lVert F(x) - f(x) \rVert = \lVert f(x) \rVert = 1$이므로 그런 $x$는 없다. 따라서 $\rho \circ F$가 정해지고 (i)에 의해 매끄럽다. $\rho(F(x)) = -f(x)$이면 $c = \lVert F(x) \rVert > 0$에 대하여 $F(x) = -cf(x)$이고 $\lVert F(x) - f(x) \rVert = 1 + c > 1$이므로 가정에 어긋난다. $f(x) = -\rho(F(x))$인 $x$도 없으므로 단위구면의 (3)에 의해 $\rho \circ F$는 $f$와 호모토픽이다. $M$이 콤팩트이면 [[smooth-approximation-on-compact-sets|콤팩트 집합 위의 연속 사상의 매끄러운 근사]]의 (1)이 $\varepsilon = 1$일 때의 $F$를 준다.

**(5).** $G : M \times [0, 1] \to \mathbb{S}^n$이 $f$에서 $g$로의 호모토피라 하자. $\hat{G}(te_1 \frown x) = G(x, t)$로 정한 $\hat{G} : Z_M \to \mathbb{S}^n$은 연속이고(이어 붙이기의 (4)의 (v)), $M$과 $\{te_1 : 0 \le t \le 1\}$이 콤팩트이므로 $Z_M$은 콤팩트이다(이어 붙이기의 (4)의 (vii)). 매끄러운 근사의 (1)에 의해 모든 $w \in Z_M$에서 $\lVert E(w) - \hat{G}(w) \rVert < 1$인 매끄러운 $E : \mathbb{R}^{1+N} \to \mathbb{R}^{n+1}$이 있다. $\lVert \hat{G}(w) \rVert = 1$이므로 $w \in Z_M$에서 $E(w)$는 영벡터가 아니고, $H(w) = \rho(E(w))$로 정한 $H : Z_M \to \mathbb{S}^n$은 매끄럽다. $H$의 시각 $0$과 $1$에서의 단면을 $f_0$, $g_0$이라 하면 $f_0$은 $g_0$과 매끄럽게 호모토픽이다.

$x$에서의 값이 $E(0_{\mathbb{R}^1} \frown x)$인 사상은 매끄럽고 $f(x) = \hat{G}(0_{\mathbb{R}^1} \frown x)$에서 거리가 $1$보다 작다. (4)의 (iii)에 의해 모든 $x$에서 $f_0(x) \ne -f(x)$이고, (4)의 (ii)에 의해 $f$는 $f_0$과 매끄럽게 호모토픽이다. 같은 까닭으로 $g_0$은 $g$와 매끄럽게 호모토픽이다. (2)에 의해 $f$는 $g$와 매끄럽게 호모토픽이다.
:::

## 예시와 반례

:::example[상수로 줄이기]
$P = \mathbb{R}^{N'}$이면 매끄러운 사상 $f : M \to \mathbb{R}^{N'}$은 모두 값이 영벡터인 상수 사상과 매끄럽게 호모토픽입니다. $F(te_1 \frown x) = (1 - t)f(x)$로 두면 됩니다. 따라서 과녁이 유클리드 공간이면 어느 두 매끄러운 사상도 서로 매끄럽게 호모토픽입니다.
:::

:::counterexample[화면은 모두 매끄럽지만 매끄러운 호모토피는 아닌 것]
$M = P = \mathbb{R}^1$이고 $F(te_1 \frown xe_1) = |t - \tfrac{1}{2}|\,e_1$이라 합시다. 단면은 모두 상수 사상이므로 매끄럽지만, $x$를 고정하고 $t$만 움직이면 $t = 1/2$에서 미분가능하지 않으므로 $F$는 매끄럽지 않습니다. 정의는 시각의 방향으로도 매끄러울 것을 요구합니다. 두 끝의 단면은 같은 상수 사상이므로, 매끄러운 호모토피는 따로 있습니다.
:::

:::counterexample[두 점 사이에는 길이 없다]
$M$이 공집합이 아니고 $P = \mathbb{S}^0 = \{e_1, -e_1\} \subseteq \mathbb{R}^1$이라 합시다. 값이 $e_1$인 상수 사상과 값이 $-e_1$인 상수 사상은 매끄럽게 호모토픽이 아닙니다. 매끄러운 호모토피가 있으면 $x \in M$ 하나를 고정했을 때 $e_1$에서 $-e_1$로 가는 $\mathbb{S}^0$ 안의 연속 경로가 생기는데, $\mathbb{S}^0$은 이산위상을 가지므로 그런 경로는 없습니다. 모든 $x$에서 $g(x) = -f(x)$이므로 (4)의 (ii)의 가정이 깨진 경우입니다.
:::

## 확인 질문

:::check[(2)의 증명에서 $\sigma$ 대신 $\sigma(s) = s$를 쓰면 무엇이 잘못되는가?]
$H$는 여전히 연속이지만 $t = 1/2$에서 매끄럽지 않을 수 있습니다. 왼쪽에서의 시각에 대한 미분계수는 $F$의 끝의 속도의 두 배이고, 오른쪽에서는 $G$의 처음 속도의 두 배입니다. 두 속도가 같을 까닭이 없습니다.
:::

:::check[$M = \emptyset$이면 이 항목의 진술들은 무엇을 말하는가?]
$Z_\emptyset = \emptyset$이고 $\emptyset$에서 $P$로 가는 사상은 하나뿐입니다. 이 사상은 매끄럽고 자기 자신과 매끄럽게 호모토픽이므로, 모든 진술이 따질 점 없이 성립합니다.
:::
