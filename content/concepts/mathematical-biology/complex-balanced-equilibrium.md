---
title: 복합체 균형 평형점
title_en: Complex-Balanced Equilibrium Points
aliases: [복합체 균형, 복합체 균형 평형점, complex balanced equilibrium, complex balancing, vertex-balanced equilibrium]
kind: theorem
field: mathematical-biology
msc: ["92E20", "34C08", "37N25"]
level: undergrad
proof: full
summary: "모든 종의 양이 양수이고 복합체마다 들어오는 흐름과 나가는 흐름이 같은 상태를 복합체 균형이라 한다. 복합체 균형이면 평형점이고, 그런 상태가 있으면 반응망은 약가역이다. 약가역이고 반응망의 결손이 0이면 비율상수가 무엇이든 그런 상태가 있다. 하나를 알면 나머지는 로그의 차가 반응 공간과 직교하는 점 전체이다."
requires: [chemical-reaction-network, deficiency-of-a-reaction-network, kernel-of-a-weakly-reversible-network, set, function, function-space-on-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, sum-over-a-finite-set, linear-map, kernel-and-range, standard-inner-product, orthogonal-complement, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, components-of-a-graph, walk-and-path-in-a-graph, equilibrium-and-stability, order-properties-of-reals, real-number-arithmetic]
sources:
  - ref: yu-craciun-reaction-systems
    loc: "2.1절 Definition 2.1, 식 (7)과 그 뒤의 문장 (p.5), Theorem 2.3 (p.6), 2.2절 Theorem 2.8, Example 2.10, Remark 2.11 (p.7)"
    checked: original
    note: "복합체 균형의 정의는 식 (7)이다. 출처는 약가역이 아니면 그런 점이 없다는 것, 모든 비율상수에서 그런 점이 있는 것이 약가역이고 결손이 0인 것과 같다는 것, 그 전체가 로그로 옮기면 S의 직교 여공간을 옮긴 것이라는 것을 증명 없이 적는다. 이 항목은 둘째 것의 한 방향을 (3)으로 진술한다. (5)의 뒤 문장은 Remark 2.11 이다. 반례 '약가역이지만 균형점이 없는 비율상수'는 Example 2.10 과 같은 발상이다. 그 예는 결손이 1 인 가역 반응망이 비율상수에 따라 복합체 균형을 갖기도 하고, 불안정한 평형점과 극한 순환을 갖기도 한다고 말한다."
  - ref: baez-biamonte-stochastic-mechanics
    loc: "23.1절 방정식의 분해 (p.235), 23.2절 Theorem 60 (p.236), Lemma 61–64 (pp.236–239)"
    checked: original
    note: "(1)의 분해와 (3)의 증명의 큰 줄기(핵의 양의 벡터를 연결류마다 상수배해 단항식의 값으로 만드는 것)는 출처와 같다. 출처는 두 공간의 합이 전체라는 Lemma 61 을 쓰고, 이 항목은 그 자리에 결손 항목의 (4)를 쓴다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 무작위 반응망으로 등식을 확인하고 경계에서 거짓이던 설명 문장 셋을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$(\mathcal{Y}, \mathcal{R})$은 종이 $m$개인 [[chemical-reaction-network|반응망]]이고 $\kappa$는 그 비율상수, $x' = f(x)$는 그 질량작용 방정식, $S$는 반응 공간이다. $x^y$, $\ln x$, $(0, \infty)^m$, 양의 평형점도 그 항목의 것이다. 연결류, 반응망의 결손 $\delta$, 선형사상 $Y$는 [[deficiency-of-a-reaction-network|반응망의 결손]], 약가역과 선형사상 $A_\kappa$는 [[kernel-of-a-weakly-reversible-network|약가역 반응망의 핵]]의 것이고, $S^\perp$는 [[orthogonal-complement|직교 여공간]]이다. $x \in \mathbb{R}^m$일 때 $y \in \mathcal{Y}$에서의 값이 $x^y$인 함수를 $x^{\mathcal{Y}} \in \mathbb{R}^{\mathcal{Y}}$로 쓴다.

**복합체 균형.** $x \in (0, \infty)^m$이 **복합체 균형**(complex balanced)이라는 것은 정확히 모든 $z \in \mathcal{Y}$에서
$$
\begin{aligned}
&\sum_{y :\, (y, z) \in \mathcal{R}} \kappa_{y \to z}\,x^y \\
&\quad = \sum_{y' :\, (z, y') \in \mathcal{R}} \kappa_{z \to y'}\,x^z
\end{aligned}
$$
일 때이다. 왼쪽은 복합체 $z$가 생기는 빠르기이고 오른쪽은 $z$가 없어지는 빠르기이다.

다음이 성립한다.

1. (방정식의 분해)
   - (i) 모든 $x \in \mathbb{R}^m$에서 $f(x) = Y(A_\kappa x^{\mathcal{Y}})$이다.
   - (ii) $x \in (0, \infty)^m$이면 다음 셋은 서로 같은 말이다: $x$는 복합체 균형이다; $A_\kappa x^{\mathcal{Y}} = 0$이다; 모든 함수 $g : \mathcal{Y} \to \mathbb{R}$에서
     $$
     \begin{aligned}
     &\sum_{(y, y') \in \mathcal{R}} \kappa_{y \to y'}\,x^y \\
     &\quad \cdot \bigl(g(y') - g(y)\bigr) = 0
     \end{aligned}
     $$
     이다.
   - (iii) $x$가 복합체 균형이면 $x$는 양의 평형점이다.
2. (있으면 약가역) 복합체 균형인 점이 있으면 반응망은 약가역이다.
3. (있을 충분조건) 반응망이 약가역이고 $\delta = 0$이면, 비율상수 $\kappa$가 무엇이든 복합체 균형인 점이 있다.
4. (하나에서 전체로) $c \in (0, \infty)^m$이 복합체 균형이라 하자. $x \in (0, \infty)^m$이면 다음 셋은 서로 같은 말이다.
   - (가) $x$는 복합체 균형이다.
   - (나) $\ln x - \ln c \in S^\perp$이다.
   - (다) $u \in S^\perp$가 있어 모든 $i \in \{1, \dots, m\}$에서 $x_i = c_i\exp(u_i)$이다.
5. (반응망의 결손이 $0$일 때의 양의 평형점) $\delta = 0$이면 모든 양의 평형점은 복합체 균형이다. 따라서 $\delta = 0$이고 반응망이 약가역이 아니면 양의 평형점이 없다.
:::

:::english
Let $(\mathcal{Y}, \mathcal{R})$ be a reaction network with $m$ species, rate constants $\kappa$, mass-action equation $x' = f(x)$ and stoichiometric subspace $S$. The notations $x^y$, $\ln x$, $(0, \infty)^m$ and the notion of a positive equilibrium point are also from that item. Linkage classes, the deficiency $\delta$ and the linear map $Y$ are as in the item on the deficiency, weak reversibility and the linear map $A_\kappa$ are as in the item on the kernel of a weakly reversible network, and $S^\perp$ is the orthogonal complement. For $x \in \mathbb{R}^m$ we write $x^{\mathcal{Y}} \in \mathbb{R}^{\mathcal{Y}}$ for the function whose value at $y \in \mathcal{Y}$ is $x^y$.

**Complex balance.** A point $x \in (0, \infty)^m$ is **complex balanced** if and only if for all $z \in \mathcal{Y}$
$$
\begin{aligned}
&\sum_{y :\, (y, z) \in \mathcal{R}} \kappa_{y \to z}\,x^y \\
&\quad = \sum_{y' :\, (z, y') \in \mathcal{R}} \kappa_{z \to y'}\,x^z.
\end{aligned}
$$
The left side is the rate at which the complex $z$ is produced, and the right side is the rate at which it is consumed.

The following hold.

1. (Factoring the equation)
   - (i) For all $x \in \mathbb{R}^m$ we have $f(x) = Y(A_\kappa x^{\mathcal{Y}})$.
   - (ii) For $x \in (0, \infty)^m$ the following three statements are equivalent: $x$ is complex balanced; $A_\kappa x^{\mathcal{Y}} = 0$; for every function $g : \mathcal{Y} \to \mathbb{R}$
     $$
     \begin{aligned}
     &\sum_{(y, y') \in \mathcal{R}} \kappa_{y \to y'}\,x^y \\
     &\quad \cdot \bigl(g(y') - g(y)\bigr) = 0.
     \end{aligned}
     $$
   - (iii) If $x$ is complex balanced, then $x$ is a positive equilibrium point.
2. (Existence implies weak reversibility) If there is a complex balanced point, then the network is weakly reversible.
3. (A sufficient condition for existence) If the network is weakly reversible and $\delta = 0$, then there is a complex balanced point, whatever the rate constants $\kappa$ are.
4. (From one to all) Let $c \in (0, \infty)^m$ be complex balanced. For $x \in (0, \infty)^m$ the following three statements are equivalent.
   - (a) $x$ is complex balanced.
   - (b) $\ln x - \ln c \in S^\perp$.
   - (c) There is $u \in S^\perp$ with $x_i = c_i\exp(u_i)$ for all $i \in \{1, \dots, m\}$.
5. (Positive equilibrium points for deficiency zero) If $\delta = 0$, then every positive equilibrium point is complex balanced. Hence if $\delta = 0$ and the network is not weakly reversible, there is no positive equilibrium point.
:::

## 직관

평형점에서는 종마다 늘어나는 양과 줄어드는 양이 같습니다. 복합체 균형은 이보다 강한 조건입니다. 복합체 $X_1 + X_2$가 만들어지는 빠르기와 없어지는 빠르기가 같고, 다른 복합체도 하나하나 그렇다는 것입니다. 복합체마다 맞으면 종마다 세어도 맞습니다. 거꾸로는 아닙니다. 서로 다른 복합체의 모자람과 남음이 종으로 셀 때 우연히 상쇄될 수 있습니다.

(1)의 분해는 이 차이가 어디서 생기는지 보여 줍니다. $x$에서 복합체마다의 흐름의 차 $A_\kappa x^{\mathcal{Y}}$를 먼저 만들고, 그다음 $Y$로 종의 변화를 읽습니다. 상쇄는 $Y$에서 일어납니다. 반응망의 결손은 $Y$가 잃어버리는 차원이므로, 반응망의 결손이 $0$이면 상쇄될 것이 없고 평형점은 모두 복합체 균형입니다.

(3)에서는 순서를 거꾸로 밟습니다. 약가역이면 복합체마다의 균형을 맞추는 양수 $b(y)$가 있습니다. 남은 일은 이 수들을 $x^y$의 꼴로 쓰는 것입니다. 로그를 취하면 $\ln b(y)$를 $\langle y, \mu \rangle$로 맞추는 문제가 되고, 연결류마다 상수만큼 어긋나도 됩니다. 반응망의 결손이 $0$이면 바로 이것이 됩니다.

(4)는 복합체 균형인 점들의 모양입니다. 로그를 취해 보면 $S^\perp$를 옮겨 놓은 평평한 집합입니다. 해는 $S$의 방향으로 움직이고, 균형점들은 로그로 볼 때 그와 수직인 방향으로 늘어서 있습니다.

## 증명

:::idea
$f = Y \circ A_\kappa$에 단항식을 넣은 꼴로 쓰면 나머지는 앞의 두 항목을 읽는 일이다. $x^y$의 로그가 $\langle y, \ln x \rangle$라는 것이 비선형인 문제를 선형대수로 바꾼다.
:::

:::hint
(3)에서 $b^L$을 모두 더한 $b$는 모든 값이 양수이고 핵에 든다. $g(y) = \ln b(y)$로 두고 결손 항목의 (4)를 써 보라.
:::

:::hint
(4)에서 $c$와 $x$가 둘 다 복합체 균형이면 $x^{\mathcal{Y}}$와 $c^{\mathcal{Y}}$는 둘 다 핵에 든다. 연결류 하나에서 비 $x^y/c^y$는 어떻게 되는가?
:::

:::proof
결손 항목은 반응망의 결손을, 핵 항목은 약가역 반응망의 핵을 가리킨다. $x \in (0, \infty)^m$이면 화학 반응망과 질량작용 방정식의 (1)에 의해 모든 $y \in \mathcal{Y}$에서 $x^y > 0$이고 $\ln(x^y) = \langle y, \ln x \rangle$이다.

**(1)** (i) $Y(e_{y'} - e_y) = y' - y$이므로
$$
\begin{aligned}
&Y(A_\kappa x^{\mathcal{Y}}) \\
&\quad = \sum_{(y, y') \in \mathcal{R}} \kappa_{y \to y'}\,x^y\,(y' - y) = f(x)
\end{aligned}
$$
이다.

(ii) 핵 항목의 (2)의 (i)을 $c = x^{\mathcal{Y}}$에 쓰면 앞의 둘이 같은 말이다. 그 (2)의 (ii)에 의해 셋째 식의 왼쪽은 $\sum_{z \in \mathcal{Y}} g(z)(A_\kappa x^{\mathcal{Y}})(z)$이다. 따라서 $A_\kappa x^{\mathcal{Y}} = 0$이면 셋째가 성립하고, 셋째가 성립하면 $g = e_z$로 두어 모든 $z$에서 $(A_\kappa x^{\mathcal{Y}})(z) = 0$을 얻는다.

(iii) (i)과 (ii)에서 나온다.

**(2)** $x$가 복합체 균형이면 $x^{\mathcal{Y}}$는 모든 값이 양수인 $\operatorname{Ker} A_\kappa$의 원소이다. 핵 항목의 (4)에 의해 반응망은 약가역이다.

**(3)** 핵 항목의 (3)의 벡터 $b^L$을 연결류마다 하나씩 잡아 모두 더한 것을 $b$라 하자. 모든 $y \in \mathcal{Y}$에서 $b(y) > 0$이다. $\delta = 0$이므로 결손 항목의 (4)를 $g(y) = \ln b(y)$에 쓰면, $\mu \in \mathbb{R}^m$과 연결류 $L$마다 실수 $\theta_L$이 있어 모든 $L$과 $y \in L$에서
$$
\langle y, \mu \rangle = \ln b(y) + \theta_L
$$
이다. $x_i = \exp(\mu_i)$로 두면 $x \in (0, \infty)^m$이고 $\ln x = \mu$이므로, $y \in L$에서
$$
x^y = \exp(\langle y, \mu \rangle) = \exp(\theta_L)\,b^L(y)
$$
이다. 핵 항목의 (3)의 (ii)에 의해 $x^{\mathcal{Y}} \in \operatorname{Ker} A_\kappa$이고, (1)의 (ii)에 의해 $x$는 복합체 균형이다.

**(4)** (2)에 의해 반응망은 약가역이다. 핵 항목의 (3)의 벡터 $b^L$을 잡는다. $c^{\mathcal{Y}} \in \operatorname{Ker} A_\kappa$이고 그 값이 모두 양수이므로, 연결류 $L$마다 양수 $\gamma_L$이 있어 $y \in L$에서 $c^y = \gamma_Lb^L(y)$이다. 따라서 핵 항목의 (3)의 (ii)에 의해, $x^{\mathcal{Y}} \in \operatorname{Ker} A_\kappa$인 것은 정확히 연결류마다 비 $x^y/c^y$가 일정할 때이다. 로그를 취하면 이것은 $y$에서의 값이
$$
\begin{aligned}
&\ln(x^y) - \ln(c^y) \\
&\quad = \langle y, \ln x - \ln c \rangle
\end{aligned}
$$
인 함수가 연결류마다 상수라는 것과 같다. 반응의 두 끝은 같은 연결류에 들고, 같은 연결류의 두 복합체는 반응을 어느 쪽으로든 따라가는 걸음으로 이어진다. 그러므로 이것은 모든 $(y, y') \in \mathcal{R}$에서 $\langle y' - y, \ln x - \ln c \rangle = 0$이라는 것과 같고, 화학 반응망과 질량작용 방정식의 (3)의 (i)에 의해 $\ln x - \ln c \in S^\perp$와 같다. 이것으로 (가)와 (나)가 같은 말이다. $u = \ln x - \ln c$인 것은 정확히 모든 $i$에서 $x_i = c_i\exp(u_i)$일 때이므로 (나)와 (다)도 같은 말이다.

**(5)** $x$가 양의 평형점이면 (1)의 (i)에 의해 $A_\kappa x^{\mathcal{Y}} \in \operatorname{Ker} Y$이고, 핵 항목의 (2)의 (iii)에 의해 $A_\kappa x^{\mathcal{Y}} \in D$이다($D$는 결손 항목의 부분공간이다). $\delta = 0$이므로 결손 항목의 (3)에 의해 $A_\kappa x^{\mathcal{Y}} = 0$이고, $x$는 복합체 균형이다. 이때 (2)에 의해 반응망은 약가역이므로, 약가역이 아니면 양의 평형점이 없다.
:::

## 예시와 반례

:::example[합쳐지고 갈라지는 반응망의 균형점]
$X_1 + X_2 \to X_3$과 $X_3 \to X_1 + X_2$의 비율상수가 차례로 $2$와 $1$이라 합시다. 두 복합체에서 균형의 식은 모두 $2x_1x_2 = x_3$입니다. $c = (1, 1, 2)$가 복합체 균형입니다.

$S^\perp$는 $u_3 = u_1 + u_2$인 벡터 전체이므로 (4)에 의해 복합체 균형인 점은
$$
(\exp(u_1),\ \exp(u_2),\ 2\exp(u_1 + u_2))
$$
꼴의 점 전체입니다. 이것은 $2x_1x_2 = x_3$인 양의 점 전체와 같습니다. 반응망의 결손이 $0$이므로 (5)에 의해 양의 평형점은 이것뿐입니다.
:::

:::counterexample[복합체 균형이 아닌 양의 평형점]
반응망의 결손이 $0$이 아니면 (5)가 성립하지 않을 수 있습니다. 포식자와 먹이의 반응망 $X_1 \to 2X_1$, $X_1 + X_2 \to 2X_2$, $X_2 \to 0$의 반응망의 결손은 $1$입니다. 비율상수가 모두 $1$이면 방정식은 $x_1' = x_1 - x_1x_2$, $x_2' = x_1x_2 - x_2$이고 $(1, 1)$이 양의 평형점입니다. 그런데 복합체 $X_1$은 없어지기만 하고 생기지 않습니다. 약가역이 아니므로 (2)에 의해 이 반응망에는 복합체 균형인 점이 없습니다.
:::

:::counterexample[약가역이지만 균형점이 없는 비율상수]
(3)에서 반응망의 결손이 $0$이라는 가정을 뺄 수 없습니다. 종이 하나이고 반응이 $0 \to X$, $X \to 3X$, $3X \to 0$이며 비율상수가 차례로 $1$, $4$, $3$이라 합시다. 한 바퀴 도는 반응망이므로 약가역이고, 반응망의 결손은 $3 - 1 - 1 = 1$입니다. 복합체 균형이려면
$$
1 = 4x = 3x^3
$$
이어야 하지만 $x = 1/4$이면 $3x^3 = 3/64$입니다. 그래서 균형점이 없습니다. 방정식은 $x' = 1 + 8x - 9x^3$이고 $x = 1$은 양의 평형점입니다.

비율상수를 $1$, $1$, $1$로 바꾸면 $x = 1$이 복합체 균형입니다. 반응망의 결손이 $0$이 아니면 균형점이 있는지가 비율상수에 달려 있을 수 있습니다.
:::

:::example[양의 평형점이 없는 반응망]
반응이 $0 \to X$ 하나뿐인 반응망은 반응망의 결손이 $2 - 1 - 1 = 0$이고 약가역이 아닙니다. (5)에 의해 양의 평형점이 없습니다. 실제로 방정식은 $x' = \kappa_{0 \to X}$이고 오른쪽은 늘 양수입니다.
:::

## 확인 질문

:::check[반응이 하나도 없는 반응망에서 복합체 균형인 점은 무엇인가?]
모든 양의 점입니다. 균형의 식의 두 쪽이 모두 빈 합 $0$입니다. 반응망의 결손은 $N - N - 0 = 0$이고, $S = \{0\}$이므로 $S^\perp = \mathbb{R}^m$이어서 (4)와도 맞습니다.
:::

:::check[$S^\perp = \{0\}$이고 복합체 균형인 점이 있으면 그런 점은 몇 개인가?]
하나입니다. (4)의 (나)에서 $\ln x = \ln c$이므로 $x = c$입니다. $S = \mathbb{R}^m$이므로 이때 적합류도 $[0, \infty)^m$ 하나입니다.
:::
