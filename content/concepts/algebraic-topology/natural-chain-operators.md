---
title: 모형 사슬로 정하는 자연스러운 작용소
title_en: Natural Operators Given by Model Chains
aliases: [모형 사슬, 자연스러운 사슬 작용소, 비순환 모형, model chains, natural chain operators, acyclic models]
kind: method
field: algebraic-topology
msc: ["55U15", "55N10"]
level: grad
summary: 표준 단체에서 정한 사슬 하나를 모든 특이 단체로 옮겨 모든 공간에 한꺼번에 작용소를 정하는 기법이다. 작용소가 사슬 사상인지는 표준 단체에서만 확인하면 되고, 0차에서 계수의 합이 같은 두 사슬 사상 사이의 사슬 호모토피가 뿔 작용소를 되풀이한 식으로 나온다.
requires: [module, singular-simplex-and-chain-complex, singular-homology, cone-operator-on-convex-sets, chain-homotopy, maps-into-a-product, recursion-theorem]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "6 Homotopy invariance of homology, Theorem 6.2 의 증명과 그 뒤의 설명, pp. 17–18; 25 Künneth and Eilenberg-Zilber, Definition 25.4–Theorem 25.11, pp. 68–70"
    checked: original
    note: "출처는 모든 단체가 표준 단체의 항등함수에서 온다는 것으로 단체의 곱을 만들고, 볼록집합의 뿔이 정해진 고르기를 준다고 말한다. 25절은 범주에서 비순환 모형 정리를 적는다. 이 항목은 범주를 쓰지 않고 두 경우만 적으며, 사슬 호모토피를 뿔 작용소의 식으로 준다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이다. $\Delta^p$, 꼭짓점 $v_0$, 항등함수 $\iota_p$, 특이 사슬과 $f_\sharp$은 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것이고, $\varepsilon$은 [[singular-homology|특이 호몰로지]]의 첨가 사상이다. 한 점으로 줄이는 호모토피와 뿔 작용소 $\operatorname{cone}_F$는 [[cone-operator-on-convex-sets|볼록집합의 뿔 작용소]]의 것이고, 사슬 호모토피는 [[chain-homotopy|사슬 호모토피]]의 것이다. 함수 $f : X \to X'$과 $g : Y \to Y'$에 대하여 $(x, y)$를 $(f(x), g(y))$로 보내는 함수를 $f \times g$로 쓴다. 두 함수가 연속이면 $f \times g$도 연속이다.

$k \ge 0$은 정수이다. 다음 두 경우를 나란히 다룬다.

- **(가)** $W$는 위상공간이고, $W$를 점 $w_0$으로 줄이는 호모토피 $F_W$가 주어져 있다. 이때 $\mathsf{M}^p = \Delta^p \times W$로 둔다.
- **(나)** $\mathsf{M}^p = \Delta^p \times \Delta^p$로 둔다.

**모형 사슬과 작용소.** 정수 $p \ge 0$마다 사슬 $m_p \in C_{p+k}(\mathsf{M}^p; R)$가 정해진 열 $m$을 차수 $k$인 **모형 사슬**의 열이라 한다. $p < 0$이면 아래의 작용소는 모두 영 준동형이다.

- (가)에서는 위상공간 $X$마다, $\sigma \in \operatorname{Sing}_p(X)$에서의 값이 $(\sigma \times i_W)_\sharp(m_p)$인 $R$-준동형 $\Theta^m_X : C_p(X; R) \to C_{p+k}(X \times W; R)$를 둔다.
- (나)에서는 위상공간 $X$, $Y$마다, $X \times Y$의 특이 $p$-단체를 $\sigma(s) = (\sigma'(s), \sigma''(s))$로 쓸 때의 값이 $(\sigma' \times \sigma'')_\sharp(m_p)$인 $R$-준동형 $\Theta^m_{X,Y} : C_p(X \times Y; R) \to C_{p+k}(X \times Y; R)$를 둔다.

이것을 $m$이 **정하는 작용소**라 한다. 공간을 적지 않고 $\Theta^m$으로도 쓴다. 모형 자신 위의 단체 $\mu_p$를 (가)에서는 $X = \Delta^p$의 $\iota_p$, (나)에서는 $X = Y = \Delta^p$의 대각함수 $\mu_p(s) = (s, s)$로 둔다. 그러면 $\Theta^m(\mu_p) = m_p$이다.

다음이 성립한다.

1. (자연성) $f : X \to X'$과 $g : Y \to Y'$이 연속이면, (가)에서는 $(f \times i_W)_\sharp \circ \Theta^m_X = \Theta^m_{X'} \circ f_\sharp$이고, (나)에서는 $(f \times g)_\sharp \circ \Theta^m_{X,Y} = \Theta^m_{X',Y'} \circ (f \times g)_\sharp$이다.
2. (사슬 사상의 판정) $k = 0$이라 하자. 모든 공간에서 $\Theta^m$이 사슬 사상인 것은 정확히 $p \ge 1$인 모든 $p$에서 $\partial m_p = \Theta^m(\partial \mu_p)$일 때이다.
3. (사슬 호모토피) $a$와 $b$가 차수 $0$인 모형 사슬의 열이고, $\Theta^a$와 $\Theta^b$가 모든 공간에서 사슬 사상이며 $\varepsilon(a_0) = \varepsilon(b_0)$이라 하자. $\mathsf{M}^p$를 줄이는 호모토피 $F_p$를, $\Delta^p$에서는 $(1 - r)s + rv_0$을, (가)의 $W$에서는 $F_W$를 성분으로 하는 것으로 둔다. 차수 $1$인 모형 사슬의 열 $h$를
   $$
   \begin{aligned}
   h_0 &= \operatorname{cone}_{F_0}(a_0 - b_0), \\
   h_p &= \operatorname{cone}_{F_p}\bigl(a_p - b_p \\
   &\qquad - \Theta^h(\partial \mu_p)\bigr) \quad (p \ge 1)
   \end{aligned}
   $$
   로 귀납으로 정하면, 모든 공간에서
   $$
   \partial \circ \Theta^h + \Theta^h \circ \partial = \Theta^a - \Theta^b
   $$
   이다. 곧 $\Theta^h$는 $\Theta^b$에서 $\Theta^a$로의 사슬 호모토피이고, 두 사슬 사상은 호몰로지에 같은 준동형을 유도한다.
4. (사슬 사상 만들기) $a_0 \in C_0(\mathsf{M}^0; R)$가 주어지면, $p \ge 1$에서
   $$
   a_p = \operatorname{cone}_{F_p}\bigl(\Theta^a(\partial \mu_p)\bigr)
   $$
   로 귀납으로 정한 모형 사슬의 열 $a$에서 $\Theta^a$는 모든 공간에서 사슬 사상이다.
:::

:::english
Let $R$ be a commutative ring with identity. For maps $f : X \to X'$ and $g : Y \to Y'$ write $f \times g$ for the map sending $(x, y)$ to $(f(x), g(y))$; it is continuous if both maps are.

Let $k \ge 0$ be an integer. Two cases are treated side by side.

- **(A)** $W$ is a topological space and a homotopy $F_W$ contracting $W$ to a point $w_0$ is given. Put $\mathsf{M}^p = \Delta^p \times W$.
- **(B)** Put $\mathsf{M}^p = \Delta^p \times \Delta^p$.

**Model chains and operators.** A sequence $m$ giving for each integer $p \ge 0$ a chain $m_p \in C_{p+k}(\mathsf{M}^p; R)$ is a sequence of **model chains** of degree $k$. For $p < 0$ all operators below are zero.

- In (A), for each topological space $X$ let $\Theta^m_X : C_p(X; R) \to C_{p+k}(X \times W; R)$ be the $R$-homomorphism whose value at $\sigma \in \operatorname{Sing}_p(X)$ is $(\sigma \times i_W)_\sharp(m_p)$.
- In (B), for topological spaces $X$, $Y$ let $\Theta^m_{X,Y} : C_p(X \times Y; R) \to C_{p+k}(X \times Y; R)$ be the $R$-homomorphism whose value at the singular $p$-simplex $\sigma(s) = (\sigma'(s), \sigma''(s))$ of $X \times Y$ is $(\sigma' \times \sigma'')_\sharp(m_p)$.

These are the operators **given by** $m$, also written $\Theta^m$ without the spaces. Let $\mu_p$ be the simplex on the model itself: $\iota_p$ of $X = \Delta^p$ in (A), and the diagonal map $\mu_p(s) = (s, s)$ for $X = Y = \Delta^p$ in (B). Then $\Theta^m(\mu_p) = m_p$.

The following hold.

1. (Naturality) If $f : X \to X'$ and $g : Y \to Y'$ are continuous, then $(f \times i_W)_\sharp \circ \Theta^m_X = \Theta^m_{X'} \circ f_\sharp$ in (A), and $(f \times g)_\sharp \circ \Theta^m_{X,Y} = \Theta^m_{X',Y'} \circ (f \times g)_\sharp$ in (B).
2. (Test for chain maps) Let $k = 0$. Then $\Theta^m$ is a chain map for all spaces exactly when $\partial m_p = \Theta^m(\partial \mu_p)$ for every $p \ge 1$.
3. (Chain homotopy) Let $a$ and $b$ be sequences of model chains of degree $0$ such that $\Theta^a$ and $\Theta^b$ are chain maps for all spaces and $\varepsilon(a_0) = \varepsilon(b_0)$. Let $F_p$ be the homotopy contracting $\mathsf{M}^p$ whose components are $(1 - r)s + rv_0$ on $\Delta^p$ and $F_W$ on the $W$ of (A). Define a sequence $h$ of model chains of degree $1$ recursively by $h_0 = \operatorname{cone}_{F_0}(a_0 - b_0)$ and $h_p = \operatorname{cone}_{F_p}(a_p - b_p - \Theta^h(\partial \mu_p))$ for $p \ge 1$. Then $\partial \circ \Theta^h + \Theta^h \circ \partial = \Theta^a - \Theta^b$ for all spaces. That is, $\Theta^h$ is a chain homotopy from $\Theta^b$ to $\Theta^a$, and the two chain maps induce the same homomorphism on homology.
4. (Constructing chain maps) Given $a_0 \in C_0(\mathsf{M}^0; R)$, let $a$ be the sequence of model chains defined recursively by $a_p = \operatorname{cone}_{F_p}(\Theta^a(\partial \mu_p))$ for $p \ge 1$. Then $\Theta^a$ is a chain map for all spaces.
:::

## 직관

특이 단체 $\sigma : \Delta^p \to X$는 모두 $\iota_p$를 $\sigma$로 옮긴 것입니다. 그래서 "모든 공간의 모든 단체에 무엇을 대응시킬까"라는 물음은 "표준 단체 하나에 무엇을 대응시킬까"로 줄어듭니다. 도장을 하나 새겨 두고 어디에나 찍는 것과 같습니다. 도장이 모형 사슬이고, 찍는 일이 $(\sigma \times i_W)_\sharp$입니다.

등식도 도장에서만 확인하면 됩니다. 모형이 되는 공간은 표준 단체나 그 곱이어서 한 점으로 줄어들고, 뿔 작용소가 순환마다 그것을 경계로 갖는 사슬을 식으로 줍니다. (3)은 아래 차수에서 만든 호모토피가 새로 정할 차수의 어긋남을 순환으로 만들어 준다는 것을 거듭 쓰는 귀납입니다. "경계가 되는 사슬을 하나 고른다"고 말하는 대신 뿔을 쓰므로 모든 $p$에서 한꺼번에 정해집니다.

(가)는 $X$에서 $X \times W$로 가는 작용소이고, $W = [0, 1]$이 호모토피를 다룰 때의 경우입니다. (나)는 곱공간의 사슬을 첫 성분과 둘째 성분을 따로 움직여 바꾸는 작용소입니다. 범주의 말로는 둘 다 함자 사이의 자연변환이고, 이 기법의 일반적인 꼴은 비순환 모형 정리라 불립니다. 여기서는 그 일반적인 꼴을 쓰지 않습니다.

## 왜 올바른가

$f \times g$의 연속은 [[maps-into-a-product|곱으로 가는 함수]]의 (2)에서 나옵니다. (나)에서 $\sigma'$과 $\sigma''$은 사영과의 합성이므로 연속입니다. $\Theta^m(\mu_p) = m_p$는 (가)에서 $\iota_p \times i_W$가, (나)에서 $\mu_p$의 두 성분이 $\iota_p$이므로 $\iota_p \times \iota_p$가 항등함수라는 것입니다. 또 모든 특이 $p$-단체는 $\mu_p$에서 나옵니다. (가)에서는 $\sigma = \sigma_\sharp(\mu_p)$이고, (나)에서는 $\sigma = (\sigma' \times \sigma'')_\sharp(\mu_p)$입니다. 아래에서는 $\Theta^m$이 나가는 쪽의 이 사슬 사상을 두 경우 모두 $\sigma_\bullet$으로, 들어오는 쪽의 $(\sigma \times i_W)_\sharp$과 $(\sigma' \times \sigma'')_\sharp$을 $\sigma^\bullet$으로 씁니다. 둘 다 사슬 사상이고 $\sigma = \sigma_\bullet(\mu_p)$, $\Theta^m(\sigma) = \sigma^\bullet(m_p)$입니다.

**1의 확인.** (가)에서 $(f \times i_W) \circ (\sigma \times i_W) = (f \circ \sigma) \times i_W$이고, (나)에서 $(f \times g) \circ (\sigma' \times \sigma'') = (f \circ \sigma') \times (g \circ \sigma'')$이며 $f \circ \sigma'$과 $g \circ \sigma''$은 $(f \times g) \circ \sigma$의 두 성분입니다. 특히 $\sigma^\bullet \circ \Theta^m = \Theta^m \circ \sigma_\bullet$입니다.

**2의 확인.** 사슬 사상이면 $\partial m_p = \partial\Theta^m(\mu_p) = \Theta^m(\partial\mu_p)$입니다. 거꾸로 이 등식이 $p \ge 1$인 모든 $p$에서 성립하면 $\sigma \in \operatorname{Sing}_p$에서
$$
\begin{aligned}
\partial\Theta^m(\sigma) &= \sigma^\bullet(\partial m_p) = \sigma^\bullet\Theta^m(\partial\mu_p) \\
&= \Theta^m(\sigma_\bullet\partial\mu_p) = \Theta^m(\partial\sigma)
\end{aligned}
$$
입니다. $p \le 0$이면 두 쪽이 모두 $0$입니다.

**3의 확인.** $F_p$가 $\mathsf{M}^p$를 줄이는 호모토피라는 것은 볼록집합의 뿔 작용소의 (1)과 (6)입니다. $h_0, \dots, h_{p-1}$이 정해지면 $\partial\mu_p$는 $(p - 1)$-사슬이므로 $\Theta^h(\partial\mu_p)$가 정해지고, 따라서 $h$는 [[recursion-theorem|재귀 정리]]로 정해집니다.

$p$에 대한 귀납으로, 모든 공간의 모든 $p$-사슬에서 등식이 성립한다는 것을 보입니다. $p < 0$이면 두 쪽이 모두 $0$입니다. $p \ge 0$이고 $p - 1$에서 성립한다고 합시다. $p \ge 1$이면 $y = a_p - b_p - \Theta^h(\partial\mu_p)$, $p = 0$이면 $y = a_0 - b_0$으로 둡니다.

$p = 0$이면 $\varepsilon(y) = 0$입니다. $p \ge 1$이면 귀납 가정을 $\partial\mu_p$에 써서
$$
\begin{aligned}
\partial\Theta^h(\partial\mu_p) &= \Theta^a(\partial\mu_p) - \Theta^b(\partial\mu_p) \\
&\quad - \Theta^h(\partial\partial\mu_p) \\
&= \partial a_p - \partial b_p
\end{aligned}
$$
를 얻고, 마지막 등호는 $\Theta^a$와 $\Theta^b$가 사슬 사상이라는 것과 $\partial\partial = 0$입니다. 그러므로 $\partial y = 0$입니다. 두 경우 모두 뿔 작용소의 (3)에 의해 $\partial h_p = \partial\operatorname{cone}_{F_p}(y) = y$입니다. 곧 $\mu_p$에서
$$
\partial\Theta^h(\mu_p) + \Theta^h(\partial\mu_p) = a_p - b_p
$$
입니다. 여기에 $\sigma^\bullet$을 쓰면 1에 의해 $\partial\Theta^h(\sigma) + \Theta^h(\partial\sigma) = \Theta^a(\sigma) - \Theta^b(\sigma)$입니다. 마지막 말은 사슬 호모토피의 (1)의 (i)입니다.

**4의 확인.** $p$에 대한 귀납으로, 모든 공간의 $p$-사슬에서 $\partial \circ \Theta^a = \Theta^a \circ \partial$임을 보입니다. $p \le 0$이면 분명합니다. $p = 1$이면 $\partial\mu_1$은 두 점의 차이이고 $\Theta^a$는 점마다 $a_0$을 옮기므로 $\varepsilon(\Theta^a(\partial\mu_1)) = \varepsilon(a_0) - \varepsilon(a_0) = 0$입니다. $p \ge 2$이면 귀납 가정에 의해 $\partial\Theta^a(\partial\mu_p) = \Theta^a(\partial\partial\mu_p) = 0$입니다. 두 경우 모두 뿔 작용소의 (3)에 의해 $\partial a_p = \Theta^a(\partial\mu_p)$이고, 2의 확인에서처럼 모든 $p$-단체로 옮깁니다.

## 예시와 반례

:::example[경로를 따라 미는 작용소]
(가)에서 $W = [0, 1]$이라 합시다. $s$를 $(s, 0)$으로, $(s, 1)$로 보내는 함수를 $\Delta^p \times [0, 1]$의 특이 $p$-단체로 본 것을 $b_p$, $a_p$라 하면 $\Theta^b = (j_0)_\sharp$, $\Theta^a = (j_1)_\sharp$입니다. 여기서 $j_r(x) = (x, r)$입니다. 둘 다 사슬 사상이고 $\varepsilon(a_0) = \varepsilon(b_0) = 1$이므로 (3)은 $(j_0)_\sharp$에서 $(j_1)_\sharp$로의 사슬 호모토피를 줍니다. $W$를 점 $0$으로 줄이면 $h_0 = \operatorname{cone}(a_0 - b_0)$은 점 $0$에서 점 $1$로 가는 선분에서 상수 $1$-단체를 뺀 것입니다.
:::

:::counterexample[공간마다 따로 정한 작용소]
위상공간 $X$마다 $C_0(X; R)$의 준동형을, $X$가 한 점이면 항등, 아니면 $0$으로 정하면 공간마다 준동형이 하나씩 있습니다. 그러나 점 $x$를 두 점 이상인 공간 $X$에 넣는 함수 $f : \{x\} \to X$에서 $f_\sharp$을 먼저 하면 $0$이고 나중에 하면 점 $x$이므로 자연스럽지 않습니다. 이런 것은 모형 사슬 하나로 정해지지 않습니다.
:::

:::counterexample[0차의 조건을 뺄 때]
(3)에서 $\varepsilon(a_0) = \varepsilon(b_0)$을 빼면 성립하지 않습니다. 한 점 공간 $W$에서 $a_p$를 $s$를 $(s, w_0)$으로 보내는 단체, $b_p = 0$으로 두면 둘 다 사슬 사상을 주지만, $X$가 한 점이면 $\Theta^a$는 $H_0(X; R) \to H_0(X \times W; R)$의 동형사상을, $\Theta^b$는 영 준동형을 유도합니다.
:::

## 확인 질문

:::check[모형 사슬이 작용소로 정해지는가?]
차수 $k$인 두 모형 사슬의 열 $m$, $m'$이 모든 공간에서 같은 작용소를 정하면 $m = m'$입니까?

---

그렇습니다. $\mu_p$에서의 값이 $\Theta^m(\mu_p) = m_p$, $\Theta^{m'}(\mu_p) = m'_p$이므로 모든 $p$에서 $m_p = m'_p$입니다.
:::

:::check[상수 단체로 보내는 작용소]
(가)에서 $W$가 한 점이고, $m_p$가 모든 값이 $(v_0, w_0)$인 $p$-단체이면 $\Theta^m$은 $\sigma$를 어떤 단체로 보냅니까? 사슬 사상입니까?

---

$\sigma$를 모든 값이 $(\sigma(v_0), w_0)$인 상수 $p$-단체로 보냅니다. 사슬 사상이 아닙니다. $p = 1$에서 $\partial m_1 = 0$이지만 $\Theta^m(\partial\iota_1)$은 점 $(v_1, w_0)$에서 점 $(v_0, w_0)$을 뺀 것이어서 $0$이 아닙니다. (2)의 판정은 $p = 1$에서 이미 깨집니다.
:::
