---
title: 근계의 두 근
title_en: Two Roots in a Root System
aliases: [근열, 근의 열, 두 근의 각과 길이의 비, 근의 합과 차, root string, alpha-string through beta, angle between two roots, length ratio of roots]
kind: theorem
field: lie-groups
msc: ["17B22"]
level: undergrad
summary: "근계에서 부호까지 다른 두 근은 일차독립이고 서로에 대한 두 정수의 곱은 0, 1, 2, 3 가운데 하나이다. 그래서 두 근이 이루는 배치는 몇 가지뿐이고, 내적이 양수이면 차가, 음수이면 합이 다시 근이다. 한 근에 다른 근을 거듭 더하고 빼서 얻는 근은 끊기지 않고 이어지며 많아야 네 개이다."
requires: [root-system, cauchy-schwarz-inequality, orthogonal-vectors, linear-independence, maximum-of-finite-set]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "21.3절 Root systems of rank 2, Theorem 21.9 와 증명, 그 뒤의 문단, Corollary 21.11 p.106"
    checked: original
    note: "Theorem 21.9 는 각과 길이의 비를 일곱 경우로 나눈 것이고, 증명은 두 정수의 곱이 각의 코사인의 제곱의 네 배라는 것이다. 이 항목은 코시–슈바르츠 부등식의 등호 조건으로 같은 것을 얻고 각은 쓰지 않는다. Corollary 21.11 은 (3)의 음수인 경우이고, 출처는 계수 2 인 근계의 분류에서 읽는다. 이 항목은 두 정수 가운데 하나가 −1 이라는 것과 반사로 바로 얻는다. 예 '두 정수로 읽은 배치' 의 표는 Theorem 21.9 의 일곱 경우와 같다. 예 '항이 넷인 근열' 의 두 근의 내적 6, 2, −3 은 Theorem 21.9 뒤의 문단이 G_2 를 정하는 수와 같고, 출처는 좌표를 적지 않는다."
  - ref: geck-construction-of-semisimple-lie-algebras
    loc: "2절 Root systems and root strings, Remark 2.1 (a) 와 그 뒤의 문장, 2.2 Root strings p.2; Lemma 2.4 p.3"
    checked: original
    note: "2.2 는 (4)의 등식과 부등식을 증명 없이 적고 다른 책을 가리킨다. 출처의 근열은 β 에서 끊기지 않고 이어지는 부분만으로 정한다. 이 항목은 β + kα 가 근인 정수 k 전체에 틈이 없다는 것까지 진술한다. Lemma 2.4 는 (3)의 양수인 경우이다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "2.2절 Lie algebras of Cartan–Killing type, Remark 2.2.15 pp.59–60; 3.2절 Finite root systems, Exercise 3.2.7 뒤의 문단 p.130, Remark 3.2.8 p.131, Example 3.2.10 p.132"
    checked: original
    note: "Remark 2.2.15 는 단순근에 대한 근열의 등식을 sl_2 의 표현의 고윳값으로 얻는다. 이 항목은 리 대수를 쓰지 않는다. Remark 3.2.8 은 두 단순근의 길이의 제곱의 비를 (2)와 같은 계산으로 구한다. p.130 의 문단은 코시–슈바르츠 부등식에서 두 정수의 곱이 0 이상 4 미만이라는 것을 얻으며 (1)과 같은 길이다. Example 3.2.10 은 2α + β 와 α + 2β 가 모두 근일 수 있는 것은 G_2 일 때뿐이라는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
근계, 근, 계수, $n(v, \alpha) = 2\langle v, \alpha \rangle / \langle \alpha, \alpha \rangle$, $\alpha$가 정하는 반사 $s_\alpha$는 [[root-system|근계]]의 것이다. $x \perp y$는 [[orthogonal-vectors|직교하는 벡터]]의 것이다. $\Phi$가 유한차원 실내적공간 $E$ 안의 근계이고, $\alpha, \beta \in \Phi$이며 $\beta \ne \alpha$, $\beta \ne -\alpha$라 하자. 다음이 성립한다.

1. (두 정수의 곱) 열 $\alpha, \beta$는 [[linear-independence|일차독립]]이고
   $$
   n(\alpha, \beta)\,n(\beta, \alpha) \in \{0, 1, 2, 3\}
   $$
   이다. $\alpha \perp \beta$이면 두 정수는 모두 $0$이다. $\alpha \perp \beta$가 아니면 $n(\alpha, \beta)$, $n(\beta, \alpha)$, $\langle \alpha, \beta \rangle$는 모두 양수이거나 모두 음수이다.
2. (길이의 비) $\langle \alpha, \alpha \rangle \ge \langle \beta, \beta \rangle$라 하자. 그러면 $n(\beta, \alpha) \in \{-1, 0, 1\}$이고 $|n(\alpha, \beta)| \le 3$이다. $\alpha \perp \beta$가 아니면
   $$
   \frac{\langle \alpha, \alpha \rangle}{\langle \beta, \beta \rangle} = |n(\alpha, \beta)| \in \{1, 2, 3\}
   $$
   이다. 특히 $\langle \alpha, \alpha \rangle = \langle \beta, \beta \rangle$이면 $n(\alpha, \beta) = n(\beta, \alpha) \in \{-1, 0, 1\}$이다.
3. (합과 차) $\langle \alpha, \beta \rangle > 0$이면 $\alpha - \beta \in \Phi$이고 $\beta - \alpha \in \Phi$이다. $\langle \alpha, \beta \rangle < 0$이면 $\alpha + \beta \in \Phi$이다.
4. (근열) 정수 $p, q \ge 0$이 있어, 정수 $k$에 대하여 $\beta + k\alpha \in \Phi$인 것은 정확히 $-q \le k \le p$일 때이다. 근의 열
   $$
   \beta - q\alpha,\ \dots,\ \beta,\ \dots,\ \beta + p\alpha
   $$
   를 $\beta$를 지나는 $\alpha$-**근열**(root string)이라 한다.
   - (i) $q - p = n(\beta, \alpha)$이고 $p + q \le 3$이다. 곧 근열의 항은 많아야 네 개이다.
   - (ii) $-q \le k \le p$이면 $s_\alpha(\beta + k\alpha) = \beta + (p - q - k)\alpha$이다. 곧 $s_\alpha$는 근열의 순서를 뒤집는다.
   - (iii) $\beta + \alpha \notin \Phi$이면 $n(\beta, \alpha) = q \ge 0$이고, $\beta - \alpha \notin \Phi$이면 $n(\beta, \alpha) = -p \le 0$이다.
:::

:::english
Let $\Phi$ be a root system in a finite-dimensional real inner product space $E$, with $n(v,\alpha) = 2\langle v,\alpha\rangle/\langle\alpha,\alpha\rangle$ and reflections $s_\alpha$. Let $\alpha,\beta\in\Phi$ with $\beta\ne\alpha$ and $\beta\neq-\alpha$.

1. $\alpha,\beta$ are linearly independent and $n(\alpha,\beta)\,n(\beta,\alpha)\in\{0,1,2,3\}$. If $\alpha\perp\beta$, both integers are $0$. Otherwise $n(\alpha,\beta)$, $n(\beta,\alpha)$ and $\langle\alpha,\beta\rangle$ are all positive or all negative.
2. (Length ratio) Suppose $\langle\alpha,\alpha\rangle\ge\langle\beta,\beta\rangle$. Then $n(\beta,\alpha)\in\{-1,0,1\}$ and $|n(\alpha,\beta)|\le3$. If $\alpha$ and $\beta$ are not orthogonal, then $\langle\alpha,\alpha\rangle/\langle\beta,\beta\rangle = |n(\alpha,\beta)|\in\{1,2,3\}$. In particular, if $\langle\alpha,\alpha\rangle=\langle\beta,\beta\rangle$, then $n(\alpha,\beta)=n(\beta,\alpha)\in\{-1,0,1\}$.
3. If $\langle\alpha,\beta\rangle>0$ then $\alpha-\beta\in\Phi$ and $\beta-\alpha\in\Phi$. If $\langle\alpha,\beta\rangle<0$ then $\alpha+\beta\in\Phi$.
4. (Root strings) There are integers $p,q\ge0$ such that, for an integer $k$, $\beta+k\alpha\in\Phi$ exactly when $-q\le k\le p$. The list $\beta-q\alpha,\dots,\beta,\dots,\beta+p\alpha$ is the **$\alpha$-root string** through $\beta$. (i) $q-p=n(\beta,\alpha)$ and $p+q\le3$, so a string has at most four terms. (ii) $s_\alpha(\beta+k\alpha)=\beta+(p-q-k)\alpha$ for $-q\le k\le p$, so $s_\alpha$ reverses the string. (iii) If $\beta+\alpha\notin\Phi$ then $n(\beta,\alpha)=q\ge0$; if $\beta-\alpha\notin\Phi$ then $n(\beta,\alpha)=-p\le0$.
:::

## 직관

두 근 $\alpha$, $\beta$를 서로의 거울에 비추면 정수 두 개가 나옵니다. 하나는 $\langle \alpha, \beta \rangle$를 $\langle \alpha, \alpha \rangle$로 나눈 것의 두 배이고, 다른 하나는 같은 내적을 $\langle \beta, \beta \rangle$로 나눈 것의 두 배입니다. 둘을 곱하면 길이가 사라지고 각에만 달린 수가 남습니다. 코시–슈바르츠 부등식은 그 수가 $4$보다 작다고 말합니다. $4$보다 작고 $0$ 이상인 정수는 네 개뿐입니다. 정수라는 조건 하나가 두 근의 각을 몇 가지로 묶어 버립니다.

곱이 $1$, $2$, $3$ 가운데 하나이면 두 정수 가운데 하나는 $1$이거나 $-1$입니다. 그러면 거울에 비출 때 근을 딱 한 번만 더하거나 뺍니다. 그래서 $\alpha + \beta$나 $\alpha - \beta$가 근이 됩니다. 예각을 이루는 두 근은 뺄 수 있고, 둔각을 이루는 두 근은 더할 수 있습니다.

근열은 이 논법을 거듭 쓴 것입니다. $\beta$에서 $\alpha$ 방향으로 한 걸음씩 옮기며 근을 찾으면, 한 번 끊긴 뒤에 다시 나타나는 일이 없습니다. 틈이 있다면 틈의 왼쪽 끝에서는 오른쪽으로 더 갈 수 없고 오른쪽 끝에서는 왼쪽으로 더 갈 수 없습니다. 왼쪽 끝의 근은 $\alpha$와 둔각을 이루지 않고 오른쪽 끝의 근은 예각을 이루지 않는데, 오른쪽으로 갈수록 $\alpha$와의 내적은 커지므로 그럴 수 없습니다.

## 증명

:::idea
(1)은 코시–슈바르츠 부등식의 등호 조건과 정수라는 것에서 나옵니다. (2)와 (3)은 (1)의 네 경우에서 두 정수 가운데 작은 쪽이 $\pm 1$이라는 관찰이고, (4)는 (3)으로 틈이 없음을 보인 뒤 $s_\alpha$가 양 끝을 맞바꾸는 것을 셈합니다.
:::

:::hint
$n(\alpha, \beta)\,n(\beta, \alpha)$를 내적으로 풀어 쓰면 분모에 무엇이 남을까요? 그 값이 $4$이면 두 근은 어떤 관계일까요?
:::

:::hint
$\langle \alpha, \beta \rangle > 0$이면 두 양의 정수의 곱이 $3$ 이하입니다. 두 정수가 모두 $2$ 이상일 수 있을까요? $n(\beta, \alpha) = 1$이면 $s_\alpha(\beta)$는 무엇일까요?
:::

:::proof
근계의 조건 (i)–(iv)는 근계의 정의의 것이다. $\alpha, \beta \ne 0_E$이므로 $\langle \alpha, \alpha \rangle > 0$이고 $\langle \beta, \beta \rangle > 0$이다.

**(1)** 열 $\alpha, \beta$가 일차종속이면 $\alpha \ne 0_E$이므로 $\beta = c\alpha$인 실수 $c$가 있고, 조건 (ii)에 의해 $\beta$는 $\alpha$이거나 $-\alpha$이다. 이것은 가정에 어긋나므로 $\alpha, \beta$는 일차독립이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1)과 (3)에 의해 $\langle \alpha, \beta \rangle^2 < \langle \alpha, \alpha \rangle \langle \beta, \beta \rangle$이다. 따라서
$$
\begin{aligned}
0 &\le n(\alpha, \beta)\,n(\beta, \alpha) \\
&= \frac{4\langle \alpha, \beta \rangle^2}{\langle \alpha, \alpha \rangle \langle \beta, \beta \rangle} < 4
\end{aligned}
$$
이고, 조건 (iv)에 의해 이 수는 정수이므로 $0$, $1$, $2$, $3$ 가운데 하나이다. $n(\alpha, \beta)$와 $n(\beta, \alpha)$는 $\langle \alpha, \beta \rangle$에 양수를 곱한 것이므로 나머지 주장이 성립한다.

**(2)** $a = |n(\alpha, \beta)|$, $b = |n(\beta, \alpha)|$라 하자. $\langle \alpha, \alpha \rangle \ge \langle \beta, \beta \rangle$이므로 $a \ge b$이다. $a$, $b$는 $0$ 이상인 정수이고 (1)에 의해 $ab \le 3$이다. $b \ge 2$이면 $ab \ge 4$이므로 $b \le 1$이다. $b = 0$이면 (1)에 의해 $\alpha \perp \beta$이고 $a = 0$이다. $b = 1$이면 $a = ab \in \{1, 2, 3\}$이고
$$
\frac{\langle \alpha, \alpha \rangle}{\langle \beta, \beta \rangle} = \frac{a}{b} = a
$$
이다. 두 길이가 같으면 $n(\alpha, \beta)$와 $n(\beta, \alpha)$는 정의에 의해 같은 수이다.

**(3)** $\langle \alpha, \beta \rangle > 0$이라 하자. (1)에 의해 $n(\alpha, \beta)$와 $n(\beta, \alpha)$는 곱이 $3$ 이하인 양의 정수이므로 적어도 하나는 $1$이다. $n(\beta, \alpha) = 1$이면 $\beta - \alpha = s_\alpha(\beta) \in \Phi$이고, $n(\alpha, \beta) = 1$이면 $\alpha - \beta = s_\beta(\alpha) \in \Phi$이다. $\Phi = -\Phi$([[root-system|근계]]의 (2))이므로 어느 경우에나 $\alpha - \beta$와 $\beta - \alpha$가 모두 근이다. $\langle \alpha, \beta \rangle < 0$이면 $-\beta$는 $\alpha$도 $-\alpha$도 아닌 근이고 $\langle \alpha, -\beta \rangle > 0$이므로, 방금 보인 것에 의해 $\alpha + \beta = \alpha - (-\beta) \in \Phi$이다.

**(4)** $K = \{k \in \mathbb{Z} : \beta + k\alpha \in \Phi\}$라 하자. $\alpha \ne 0_E$이므로 $k$가 다르면 $\beta + k\alpha$도 다르고, $\Phi$가 유한집합이므로 $K$도 유한집합이다. $0 \in K$이다. $p$를 $K$의 최댓값, $-q$를 $K$의 최솟값으로 두자([[maximum-of-finite-set|유한집합의 최댓값]]). $p \ge 0$, $q \ge 0$이다. $\alpha, \beta$는 일차독립이므로 모든 정수 $k$에서 $\beta + k\alpha$는 $0_E$도 $\alpha$도 $-\alpha$도 아니다.

$-q \le k \le p$인 모든 정수 $k$가 $K$에 속함을 보인다. 그렇지 않다고 하자. $K$에 속하지 않는 그런 정수 가운데 가장 작은 것을 $m$이라 하면 $-q < m < p$이고 $m - 1 \in K$이다. $m$보다 큰 $K$의 원소 가운데 가장 작은 것을 $l$이라 하면 $l - 1 \notin K$이고 $m - 1 < l$이다. $\gamma = \beta + (m - 1)\alpha$, $\delta = \beta + l\alpha$는 근이고 $\gamma + \alpha \notin \Phi$, $\delta - \alpha \notin \Phi$이다. (3)에 의해 $\langle \gamma, \alpha \rangle \ge 0$이고 $\langle \delta, \alpha \rangle \le 0$이다. 그러나
$$
\begin{aligned}
&\langle \delta, \alpha \rangle - \langle \gamma, \alpha \rangle \\
&\quad = (l - m + 1)\langle \alpha, \alpha \rangle > 0
\end{aligned}
$$
이므로 모순이다. 따라서 $K$는 정확히 $-q \le k \le p$인 정수 $k$ 전체의 집합이다.

$k$가 정수이면
$$
\begin{aligned}
&s_\alpha(\beta + k\alpha) \\
&\quad = \beta - n(\beta, \alpha)\alpha - k\alpha \\
&\quad = \beta + (-n(\beta, \alpha) - k)\alpha
\end{aligned}
$$
이다. $s_\alpha(\Phi) = \Phi$이고 $s_\alpha \circ s_\alpha = i_E$이므로, $k \in K$인 것은 정확히 $-n(\beta, \alpha) - k \in K$일 때이다. 따라서 $k$를 $-n(\beta, \alpha) - k$로 보내는 함수는 $K$의 최댓값 $p$를 최솟값 $-q$로 보내고, $-n(\beta, \alpha) - p = -q$이다. 곧 $n(\beta, \alpha) = q - p$이다. 이것을 위 식에 넣으면 (ii)를 얻는다.

$\gamma = \beta - q\alpha$는 $\alpha$도 $-\alpha$도 아닌 근이고 $n(\gamma, \alpha) = n(\beta, \alpha) - 2q = -(p + q)$이다. (1)에 의해 $n(\gamma, \alpha)\,n(\alpha, \gamma) \le 3$이고, $n(\gamma, \alpha) \ne 0$이면 $n(\alpha, \gamma)$도 $0$이 아닌 정수이므로 $|n(\gamma, \alpha)| \le 3$이다. 따라서 $p + q \le 3$이고 (i)이 증명되었다.

(iii) $\beta + \alpha \notin \Phi$이면 $p = 0$이므로 $n(\beta, \alpha) = q$이고, $\beta - \alpha \notin \Phi$이면 $q = 0$이므로 $n(\beta, \alpha) = -p$이다.
:::

## 예시와 반례

:::example[두 정수로 읽은 배치]
$\langle \alpha, \alpha \rangle \ge \langle \beta, \beta \rangle$일 때 (1)과 (2)가 허락하는 경우는 다음과 같습니다. 마지막 칸의 각은 $4\cos^2\varphi$가 두 정수의 곱과 같다는 것에서 셈한 것이고, 증명에는 쓰지 않습니다. 한 줄의 $\pm$는 모두 같은 부호로 읽고, $+$일 때 앞의 각, $-$일 때 뒤의 각입니다.

| $n(\beta, \alpha)$ | $n(\alpha, \beta)$ | 길이의 제곱의 비 | 각 |
|---|---|---|---|
| $0$ | $0$ | 정해지지 않음 | $90^\circ$ |
| $\pm 1$ | $\pm 1$ | $1$ | $60^\circ$, $120^\circ$ |
| $\pm 1$ | $\pm 2$ | $2$ | $45^\circ$, $135^\circ$ |
| $\pm 1$ | $\pm 3$ | $3$ | $30^\circ$, $150^\circ$ |
:::

:::example[항이 넷인 근열]
$\mathbb{R}^3$의 벡터 $\alpha = (-2, 1, 1)$과 $\beta = (1, -1, 0)$을 생각합시다. 서로 다른 $i$, $j$에 대한 $e_i - e_j$ 여섯 개와 $\pm(2, -1, -1)$, $\pm(-1, 2, -1)$, $\pm(-1, -1, 2)$ 여섯 개를 모으면, 좌표의 합이 $0$인 벡터의 평면 안의 근계가 됩니다. $\langle \alpha, \alpha \rangle = 6$, $\langle \beta, \beta \rangle = 2$, $\langle \alpha, \beta \rangle = -3$이므로 $n(\alpha, \beta) = -3$입니다. $\alpha$를 지나는 $\beta$-근열은
$$
\begin{aligned}
\alpha &= (-2, 1, 1), \\
\alpha + \beta &= (-1, 0, 1), \\
\alpha + 2\beta &= (0, -1, 1), \\
\alpha + 3\beta &= (1, -2, 1)
\end{aligned}
$$
입니다. $q = 0$, $p = 3$이고 $q - p = -3 = n(\alpha, \beta)$입니다. 이 근계를 $\mathrm{G}_2$형이라 부릅니다.
:::

:::counterexample[수직인 두 근의 합]
$\alpha \perp \beta$일 때는 합이 근인지 아닌지가 정해지지 않습니다. $\mathbb{R}^2$에서 $\{\pm e_1, \pm e_2\}$는 근계이고 $e_1 + e_2$는 근이 아닙니다. 여기에 $\pm e_1 \pm e_2$를 더한 여덟 벡터도 근계인데, 이번에는 $e_1 + e_2$와 $e_1 - e_2$가 모두 근입니다. 두 경우 모두 $n(e_2, e_1) = 0$이므로 (4)에서 $p = q$이고, 앞에서는 $p = q = 0$, 뒤에서는 $p = q = 1$입니다.
:::

:::counterexample[내적이 양수인데 합도 근인 경우]
(3)은 한쪽 방향만 말합니다. 내적이 양수라고 해서 합이 근이 아닌 것은 아닙니다. $\mathrm{G}_2$형 근계에서 $\beta = (1, -1, 0)$과 $\gamma = (1, 0, -1)$은 $\langle \beta, \gamma \rangle = 1 > 0$이므로 차 $(0, -1, 1)$이 근입니다. 그런데 합 $(2, -1, -1)$도 근입니다.
:::

## 확인 질문

:::check[두 근 α, β 의 길이의 제곱의 비가 4 일 수 있을까요?]
두 근이 수직이 아니면 그럴 수 없습니다. $\beta = \pm\alpha$이면 비는 $1$이고, 그렇지 않으면 (2)에 의해 비는 $1$, $2$, $3$이거나 그 역수입니다. 수직이면 이 정리는 길이의 비에 관해 아무것도 말하지 않습니다. 실제로 $\{\pm e_1, \pm 2e_2\}$는 $\mathbb{R}^2$ 안의 근계이고 비가 $4$입니다.
:::

:::check[β − α 가 근이 아니고 n(β, α) = −2 이면 β 를 지나는 α-근열은 무엇일까요?]
$q = 0$이므로 $p = -n(\beta, \alpha) = 2$입니다. 근열은 $\beta$, $\beta + \alpha$, $\beta + 2\alpha$이고, $s_\alpha$는 $\beta$와 $\beta + 2\alpha$를 맞바꾸고 가운데의 $\beta + \alpha$를 그대로 둡니다. 그러므로 $\beta + \alpha$는 $\alpha$와 수직입니다.
:::
