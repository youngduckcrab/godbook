---
title: 차세대 행렬의 예
title_en: Examples of Next-Generation Matrices
aliases: [계수가 1 인 차세대 행렬, 두 무리 사이의 감염, 잠복 단계가 있는 모형의 재생산수, SEIR 모형의 기초 재생산수, rank-one next-generation matrix, SEIR model]
kind: proposition
field: mathematical-biology
msc: ["92D30", "15A18", "34D20"]
level: undergrad
proof: full
summary: "차세대 행렬로 기초 재생산수를 구하는 세 가지 경우를 계산한다. 새로 감염된 사람이 들어가는 무리의 비율이 늘 같은 경우, 두 무리가 서로에게만 옮기는 경우, 아직 옮기지 못하는 단계가 있는 경우이다. 끝으로 같은 방정식을 다르게 나누면 재생산수의 값은 달라져도 1 과의 크기 관계는 달라지지 않는 것을 본다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, matrix, matrix-product, matrix-vector-product, modulus-of-complex-number, complex-field, open-set-in-metric-space, next-generation-threshold, m-matrix, componentwise-order-on-rn, standard-inner-product, sir-with-births-and-deaths, equilibrium-and-stability, spectral-radius, eigenvalue-over-a-field, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-map, continuously-differentiable-maps-are-locally-lipschitz, jacobian-matrix]
sources:
  - ref: segovia-petri-nets-epidemiology
    loc: "2.1절 Example 8 (p.7), 3.1절 Example 18 (pp.20–21), 5절 식 (32)와 그 아래의 문단 (p.31), Table 6 의 SEIR[Mar15] 줄 (p.37)"
    checked: original
    note: "(3)의 모형은 Example 8 의 η, α, Λ 를 σ, γ, μ 로 쓴 것이고, Table 6 의 그 줄에 F, V 와 재생산수가 있다. Example 18 은 감염된 두 구획이 서로에게만 옮기는 2×2 차세대 행렬이고 재생산수가 제곱근으로 나온다. 출처는 그 까닭을 F 의 계수가 2 라는 것에서 찾는다(p.21). 이 항목의 (2)가 그 꼴이다. 출처는 차세대 행렬의 계수가 1 이면 특성다항식에서 대각합이 해가 된다고 적고, 이 항목의 (1)은 그것을 두 벡터의 내적으로 적어 증명한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$F$, $V$, 차세대 행렬 $G = FV^{-1}$과 기초 재생산수 $\mathcal{R} = \operatorname{spr}(G)$는 [[next-generation-threshold|차세대 행렬과 문턱]]의 것이고, 정칙 M-행렬은 [[m-matrix|정칙 M-행렬]], $x \ge 0$은 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]의 것이다.

1. (새 감염의 비율이 정해진 경우) $m$이 자연수이고 $a$, $b \in \mathbb{R}^m$이 $a \ge 0$, $b \ge 0$이며, $F$가 $(i, j)$ 성분이 $a_ib_j$인 $m \times m$ 행렬이고 $V$가 $m \times m$ 정칙 M-행렬이라 하자. 그러면 $F \ge O$이고
   $$
   \mathcal{R} = \langle b, V^{-1}a \rangle
   $$
   이다.
2. (서로에게만 옮기는 두 무리) $b_1$, $b_2$가 $0$ 이상이고 $d_1$, $d_2$가 양수이며
   $$
   \begin{aligned}
   F &= \begin{pmatrix} 0 & b_1 \\ b_2 & 0 \end{pmatrix}, \\
   V &= \begin{pmatrix} d_1 & 0 \\ 0 & d_2 \end{pmatrix}
   \end{aligned}
   $$
   이면 $V$는 정칙 M-행렬이고
   $$
   \mathcal{R} = \sqrt{\frac{b_1}{d_2} \cdot \frac{b_2}{d_1}}
   $$
   이다.
3. (아직 옮기지 못하는 단계) $\beta$, $\sigma$, $\gamma$, $\mu$가 양수이고 $x \in \mathbb{R}^3$에 대하여
   $$
   \begin{aligned}
   f_1(x) &= \beta x_3x_2 - (\sigma + \mu)x_1, \\
   f_2(x) &= \sigma x_1 - (\gamma + \mu)x_2, \\
   f_3(x) &= \mu - \mu x_3 - \beta x_3x_2
   \end{aligned}
   $$
   이고 $f(x) = (f_1(x), f_2(x), f_3(x))$라 하자. $x_1$은 감염되었지만 아직 남에게 옮기지 못하는 사람, $x_2$는 옮기는 사람, $x_3$은 걸리지 않은 사람의 비율로 읽고, 회복한 사람의 비율은 $1 - x_1 - x_2 - x_3$으로 둔다. 모형의 가정은 [[sir-with-births-and-deaths|출생과 사망이 있는 SIR 모형]]에, 새로 감염된 사람이 먼저 첫째 무리에 들어가 일정한 비율 $\sigma$로 둘째 무리로 옮겨 간다는 것을 더한 것이다. $f$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하고 $p = (0, 0, 1)$은 $x' = f(x)$의 평형점이다.
   $$
   \begin{aligned}
   F &= \begin{pmatrix} 0 & \beta \\ 0 & 0 \end{pmatrix}, \\
   V &= \begin{pmatrix} \sigma + \mu & 0 \\ -\sigma & \gamma + \mu \end{pmatrix}
   \end{aligned}
   $$
   라 하면 $F \ge O$이고 $V$는 정칙 M-행렬이며
   $$
   \mathcal{R} = \frac{\beta\sigma}{(\sigma + \mu)(\gamma + \mu)}
   $$
   이다. $\mathcal{R} < 1$이면 $p$는 점근 안정이고, $1 < \mathcal{R}$이면 $p$는 불안정이다.
4. (다르게 나누기) (3)에서
   $$
   \begin{aligned}
   F' &= \begin{pmatrix} 0 & \beta \\ \sigma & 0 \end{pmatrix}, \\
   V' &= \begin{pmatrix} \sigma + \mu & 0 \\ 0 & \gamma + \mu \end{pmatrix}
   \end{aligned}
   $$
   라 하면 $F' - V' = F - V$이고 $F' \ge O$이며 $V'$은 정칙 M-행렬이다. $(F', V')$의 기초 재생산수는 $\sqrt{\mathcal{R}}$이다. $\mathcal{R}$이 $1$보다 작은 것, $1$인 것, $1$보다 큰 것은 각각 $\sqrt{\mathcal{R}}$이 그런 것과 같다.
:::

:::english
$F$, $V$, the next-generation matrix $G = FV^{-1}$ and the basic reproduction number $\mathcal{R} = \operatorname{spr}(G)$ are those of the entry on the next-generation matrix and the threshold, nonsingular M-matrices are those of the entry of that name, $x \ge 0$ is the componentwise order on $\mathbb{R}^n$, and $\langle \cdot, \cdot \rangle$ is the standard inner product.

1. (New infections in fixed proportions) Let $m$ be a natural number, let $a$, $b \in \mathbb{R}^m$ satisfy $a \ge 0$, $b \ge 0$, let $F$ be the $m \times m$ matrix whose $(i, j)$ entry is $a_ib_j$, and let $V$ be an $m \times m$ nonsingular M-matrix. Then $F \ge O$ and
   $$
   \mathcal{R} = \langle b, V^{-1}a \rangle.
   $$
2. (Two groups that infect only each other) Let $b_1$, $b_2$ be at least $0$, let $d_1$, $d_2$ be positive, and let
   $$
   \begin{aligned}
   F &= \begin{pmatrix} 0 & b_1 \\ b_2 & 0 \end{pmatrix}, \\
   V &= \begin{pmatrix} d_1 & 0 \\ 0 & d_2 \end{pmatrix}.
   \end{aligned}
   $$
   Then $V$ is a nonsingular M-matrix and
   $$
   \mathcal{R} = \sqrt{\frac{b_1}{d_2} \cdot \frac{b_2}{d_1}}.
   $$
3. (A stage that is not yet infectious) Let $\beta$, $\sigma$, $\gamma$, $\mu$ be positive, and for $x \in \mathbb{R}^3$ let
   $$
   \begin{aligned}
   f_1(x) &= \beta x_3x_2 - (\sigma + \mu)x_1, \\
   f_2(x) &= \sigma x_1 - (\gamma + \mu)x_2, \\
   f_3(x) &= \mu - \mu x_3 - \beta x_3x_2
   \end{aligned}
   $$
   and $f(x) = (f_1(x), f_2(x), f_3(x))$. We read $x_1$ as the fraction of people who are infected but not yet infectious, $x_2$ as the fraction who are infectious and $x_3$ as the fraction who have not been infected, and we let $1 - x_1 - x_2 - x_3$ be the fraction who have recovered. The assumptions of the model are those of the SIR model with births and deaths, together with the assumption that newly infected people first enter the first group and move to the second group at a constant rate $\sigma$. $f$ satisfies the hypothesis of the entry on equilibrium points and asymptotic stability, and $p = (0, 0, 1)$ is an equilibrium point of $x' = f(x)$. Put
   $$
   \begin{aligned}
   F &= \begin{pmatrix} 0 & \beta \\ 0 & 0 \end{pmatrix}, \\
   V &= \begin{pmatrix} \sigma + \mu & 0 \\ -\sigma & \gamma + \mu \end{pmatrix}.
   \end{aligned}
   $$
   Then $F \ge O$, $V$ is a nonsingular M-matrix, and
   $$
   \mathcal{R} = \frac{\beta\sigma}{(\sigma + \mu)(\gamma + \mu)}.
   $$
   If $\mathcal{R} < 1$, then $p$ is asymptotically stable, and if $1 < \mathcal{R}$, then $p$ is unstable.
4. (A different splitting) In (3), put
   $$
   \begin{aligned}
   F' &= \begin{pmatrix} 0 & \beta \\ \sigma & 0 \end{pmatrix}, \\
   V' &= \begin{pmatrix} \sigma + \mu & 0 \\ 0 & \gamma + \mu \end{pmatrix}.
   \end{aligned}
   $$
   Then $F' - V' = F - V$, $F' \ge O$, and $V'$ is a nonsingular M-matrix. The basic reproduction number of $(F', V')$ is $\sqrt{\mathcal{R}}$. That $\mathcal{R}$ is less than $1$, equal to $1$, or greater than $1$ is the same as the corresponding statement for $\sqrt{\mathcal{R}}$.
:::

## 직관

스펙트럼 반지름을 손으로 구하는 일은 보통 번거롭습니다. 그러나 새로 감염된 사람이 늘 같은 비율 $a$로 무리에 나뉘어 들어간다면 세대마다 사람들의 구성이 같아지고, 차세대 행렬은 그 구성에 수 하나를 곱하는 일만 합니다. 그 수는 비율 $a$로 들어온 사람들이 각 무리에서 보내는 시간 $V^{-1}a$에, 무리마다의 옮기는 힘 $b$를 곱해 더한 것입니다.

두 무리가 서로에게만 옮기면 첫째 무리의 감염은 한 세대 뒤에 둘째 무리로, 두 세대 뒤에 다시 첫째 무리로 돌아옵니다. 두 세대에 걸쳐 $(b_1/d_2)(b_2/d_1)$배가 되므로 한 세대의 몫은 그 제곱근입니다.

(4)는 세대를 무엇으로 셀지가 약속이라는 것을 보여 줍니다. (3)에서는 사람이 새로 감염되는 일만 한 세대로 셌습니다. (4)에서는 옮기지 못하는 단계에서 옮기는 단계로 넘어가는 일까지 한 세대로 세므로, 같은 한 바퀴를 두 세대로 셉니다. 그래서 값은 제곱근이 되지만, 늘어나는지 줄어드는지는 세는 방법에 따라 바뀌지 않습니다.

## 증명

:::idea
(1)은 $Gz$가 언제나 $a$의 배수임을 보고 고윳값을 모두 구한다. (2)는 $G$의 제곱이 단위행렬의 배수임을 쓴다. (3)은 (1)에 넣고 차세대 행렬과 문턱의 (3)으로 안정성을 얻는다. (4)는 (2)에 넣는다.
:::

:::hint
(1)에서 $0$이 아닌 고윳값에 속하는 고유벡터는 $a$의 배수이다.
:::

:::hint
(3)의 $F$는 $a = (1, 0)$, $b = (0, \beta)$로 (1)의 꼴이다.
:::

:::proof
[[spectral-radius|스펙트럼 반지름]]은 실행렬 $A$에서도 $\iota(A)$의 고윳값을 모두 본다. 복소수 $\lambda$가 $\iota(A)$의 고윳값인 것은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (2)에 의해 $0$이 아닌 복소 벡터 $z$가 있어 $\iota(A)z = \lambda z$인 것이다.

**(1)** $f_{i,j} = a_ib_j \ge 0$이므로 $F \ge O$이다. $w = \langle b, V^{-1}a \rangle$라 하자. $V^{-1} \ge O$이므로 ℝⁿ 의 성분별 순서의 (3), (4)에 의해 $w \ge 0$이다. $z \in \mathbb{C}^m$에 대하여
$$
c(z) = \sum_{j=1}^{m} b_j\bigl(\iota(V^{-1})z\bigr)_j
$$
라 하면 $\iota(G)z = c(z)a$이고, $c$는 선형이며 $c(a) = w$이다.

$\lambda$가 $\iota(G)$의 고윳값이고 $z \ne 0$, $\iota(G)z = \lambda z$라 하자. $\lambda \ne 0$이면 $\lambda z = c(z)a$이고 $z \ne 0$이므로 $c(z) \ne 0$이다. 양쪽에 $c$를 적용하면 $\lambda c(z) = c(z)w$이므로 $\lambda = w$이다. 곧 고윳값은 $0$이거나 $w$이고 $\operatorname{spr}(G) \le w$이다. $w = 0$이면 $\operatorname{spr}(G) = 0 = w$이다. $0 < w$이면 $a \ne 0$이고 $Ga = c(a)a = wa$이므로 $w$는 고윳값이고 $\operatorname{spr}(G) = w$이다.

**(2)** $V$의 대각 밖의 성분은 $0$이고 $x = (1, 1)$에서 $Vx = (d_1, d_2) > 0$이므로 정칙 M-행렬의 (1)의 (라)에 의해 $V$는 정칙 M-행렬이다. $F \ge O$이고
$$
\begin{aligned}
G &= \begin{pmatrix} 0 & b_1/d_2 \\ b_2/d_1 & 0 \end{pmatrix}, \\
G^2 &= qI_2, \quad q = \frac{b_1}{d_2} \cdot \frac{b_2}{d_1}
\end{aligned}
$$
이다. 스펙트럼 반지름의 (1)의 (iii)과 (ii)에 의해 $\mathcal{R}^2 = \operatorname{spr}(G^2) = q\operatorname{spr}(I_2) = q$이고, $\mathcal{R} \ge 0$이므로 $\mathcal{R} = \sqrt{q}$이다.

**(3)** $f$의 성분은 좌표 함수의 다항식이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)에 의해 연속미분가능하다. [[continuously-differentiable-map|연속미분가능한 사상]]은 모든 점에서 전미분가능하고, [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 $f$는 평형점과 점근 안정의 가정을 만족한다. $f(p) = 0$은 바로 계산된다.

$V$의 대각 밖의 성분은 $0$과 $-\sigma$이다. $x = (\gamma + \mu, \sigma + 1)$이라 하면 $x > 0$이고
$$
\begin{aligned}
Vx = \bigl(&(\sigma + \mu)(\gamma + \mu), \\
&\gamma + \mu\bigr) > 0
\end{aligned}
$$
이므로 (라)에 의해 $V$는 정칙 M-행렬이다. $F$는 $a = (1, 0)$, $b = (0, \beta)$로 (1)의 꼴이다. $y = V^{-1}a$는 $Vy = a$의 해이므로 $y_1 = 1/(\sigma + \mu)$이고 $y_2 = \sigma y_1/(\gamma + \mu)$이다. (1)에 의해
$$
\mathcal{R} = \beta y_2 = \frac{\beta\sigma}{(\sigma + \mu)(\gamma + \mu)}
$$
이다.

[[jacobian-matrix|야코비 행렬]]의 (2)에 의해
$$
\begin{aligned}
&[Df(p)] \\
&= \begin{pmatrix} -(\sigma + \mu) & \beta & 0 \\ \sigma & -(\gamma + \mu) & 0 \\ 0 & -\beta & -\mu \end{pmatrix}
\end{aligned}
$$
이고, 이것은 $m = 2$, $k = 1$, $C = (0 \ \ {-\beta})$, $H = (-\mu)$로 차세대 행렬과 문턱의 (3)의 꼴이다. $H$의 단 하나의 근 $-\mu$는 음수이므로 그 (3)에서 결론을 얻는다.

**(4)** $F' - V' = F - V$는 성분을 견주면 된다. $F' \ge O$이고, (2)를 $b_1 = \beta$, $b_2 = \sigma$, $d_1 = \sigma + \mu$, $d_2 = \gamma + \mu$로 쓰면 $V'$은 정칙 M-행렬이고 $(F', V')$의 기초 재생산수는
$$
\sqrt{\frac{\beta\sigma}{(\gamma + \mu)(\sigma + \mu)}} = \sqrt{\mathcal{R}}
$$
이다. $0$ 이상인 수와 그 제곱근은 $1$과의 크기 관계가 같다.
:::

## 예시와 반례

:::example[만든 수로 견주는 두 나눔]
$\beta = 3$, $\sigma = 1/2$, $\gamma = 1/3$, $\mu = 1/10$이라 합시다. 모두 설명을 위해 만든 수입니다. $\sigma + \mu = 3/5$, $\gamma + \mu = 13/30$이므로
$$
\mathcal{R} = \frac{3/2}{(3/5)(13/30)} = \frac{75}{13}
$$
이고 소수로 약 $5.77$입니다. (4)의 나눔에서는 그 제곱근 약 $2.40$이 나옵니다. 두 수는 다르지만 모두 $1$보다 크고, 어느 쪽으로 보아도 평형점 $p$는 불안정입니다.
:::

:::example[잠복 단계가 아주 짧을 때]
(3)의 $\mathcal{R}$을
$$
\frac{\sigma}{\sigma + \mu} \cdot \frac{\beta}{\gamma + \mu}
$$
로 쓸 수 있습니다. 앞의 몫은 첫째 무리에 들어온 사람이 죽지 않고 둘째 무리로 넘어갈 몫입니다. $\sigma$를 키우면 이 몫은 $1$로 가고, $\mathcal{R}$은 잠복 단계가 없는 모형의 값 $\beta/(\gamma + \mu)$로 갑니다.
:::

:::counterexample[재생산수는 방정식만으로 정해진다는 짐작]
(3)과 (4)의 두 쌍은 $F - V$가 같으므로 선형화한 방정식이 같습니다. 그런데 기초 재생산수는 $\mathcal{R}$과 $\sqrt{\mathcal{R}}$로, $1$이 아닌 한 서로 다릅니다. 재생산수를 말하려면 무엇을 새 감염으로 셀지를 먼저 정해야 합니다. 방정식에서 저절로 나오는 것은 $1$보다 큰지 작은지입니다.
:::

:::counterexample[무리마다의 재생산수를 더하거나 가장 큰 것을 고르는 계산]
(2)에서 $b_1/d_2 = 4$, $b_2/d_1 = 1/8$이라 합시다. 한쪽 방향의 수 $4$는 $1$보다 훨씬 크지만 $\mathcal{R} = \sqrt{1/2}$은 $1$보다 작습니다. 한 바퀴를 돌아야 같은 무리로 돌아오므로 두 수는 더해지지 않고 곱해집니다.
:::

## 확인 질문

:::check[(2)에서 $b_2 = 0$이면 $\mathcal{R}$은 얼마이고, 그 까닭은 무엇입니까?]
$0$입니다. 첫째 무리가 둘째 무리에 옮기지 못하므로 감염은 둘째 무리에서 첫째 무리로 한 번 건너간 뒤 더 이어지지 않습니다. 이때 $G^2 = O$입니다.
:::

:::check[(1)에서 $a$를 양수 $c$배 하고 $b$를 $1/c$배 하면 어떻게 됩니까?]
$F$의 성분 $a_ib_j$가 그대로이므로 $F$도 $\mathcal{R}$도 바뀌지 않습니다. 식 $\langle b, V^{-1}a \rangle$에서도 $c$가 지워집니다. 두 벡터로 나누어 적는 방법은 하나가 아니지만 재생산수는 그것에 기대지 않습니다.
:::
