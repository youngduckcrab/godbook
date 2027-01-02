---
title: 초과복제의 쌍대성
title_en: Superhedging Duality
aliases: [초과복제, 초과복제 비용, 과다헤지, 무차익 가격의 범위, superhedging, superreplication, cost of superhedging, no-arbitrage price interval]
kind: theorem
field: mathematical-finance
msc: ["91G20", "90C46"]
level: undergrad
summary: 어느 상태에서나 청구권 이상을 주는 포트폴리오의 비용 가운데 가장 작은 것은, 성분이 0 이상인 상태가격들이 그 청구권에 매기는 값 가운데 가장 큰 것과 같다. 선형계획의 강 쌍대성으로 증명한다. 청구권을 새 자산으로 더해도 차익거래가 생기지 않는 가격 전체는, 복제할 수 있으면 한 점이고 복제할 수 없으면 양 끝을 뺀 열린구간이다.
requires: [real-number-arithmetic, order-properties-of-reals, upper-bound-and-supremum, interval, maximum-of-finite-set, matrix, matrix-vector-product, transpose, standard-basis, standard-inner-product, componentwise-order-on-rn, rn-identifications-and-concatenation, convex-set, linear-program, dual-linear-program, strong-duality-theorem, one-period-market, fundamental-theorem-one-period, replication-and-completeness]
proof: full
sources:
  - ref: riedel-finance-without-probabilistic-prior
    loc: "3.1 Claims and No Arbitrage Prices, Corollary 3.2, p.11; 3.2 Superhedging and Linear Programming, Definition 3.3, Problem 3.4, p.11; Problem 3.5, p.12; Theorem 3.6, Corollary 3.7, p.13"
    checked: original
    note: "출처는 상태의 집합이 콤팩트 거리공간이고 보수가 연속인 시장에서 가장 싼 초과복제와 마팅게일 측도에 관한 쌍대 문제를 무한차원의 선형계획으로 다룬다. 이 항목은 상태가 유한 개인 경우를 유한한 선형계획의 강 쌍대성으로 증명한다. (3)은 출처의 Corollary 3.2 의 판정을 써서 가격의 집합을 구간으로 적은 것이다. Corollary 3.7 은 가장 싼 초과복제의 값과 아래쪽의 값이 무차익 가격들의 상한과 하한이라는 것이고, 출처는 상한이 모든 열린집합에 양수를 주는 마팅게일 측도에서 나타나지 않는다고 적는다(p.10, p.13)."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "4.2 2nd Fundamental Theorem of Asset Pricing, Definition 4.2.4, p.75; Theorem 4.2.5, p.76"
    checked: original
    note: "출처는 초과복제 비용을 정의하고, 그것이 위험중립 확률들에 관한 할인한 보수의 평균의 상한과 같다는 Theorem 4.2.5 를 증명 없이 적는다. 이 항목은 유한한 시장에서 상한이 아니라 최댓값으로, 성분이 0 인 상태가격까지 넣어 적고 증명한다. 출처는 무차익 가격의 범위를 열린구간으로 적는다(p.76). 복제할 수 없을 때의 (3)에 해당한다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Risk/Superhedging.lean, superhedgingPrice_isLUB (255–256줄); MathFinLib/Pricing/SuperhedgingDuality.lean, emm_le_superReplication (108–111줄)"
    checked: original
    note: "출처는 상태가 유한 개인 시장을 초과수익으로 적고, 초과복제에 드는 돈의 하한이 성분이 0 이어도 되는 마팅게일 확률들에 관한 보수의 평균의 상한과 같다고 증명한다. 무위험 자산이 있을 때의 (1)에 해당한다. emm_le_superReplication 은 그 가운데 평균이 초과복제의 비용 이하라는 쪽이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$m$, $n$이 자연수이고 $(S, D)$가 상태가 $m$개, 자산이 $n$개인 [[one-period-market|한 시기의 유한 시장]]이라 하자. 이 시장에 차익거래가 없고, $Db > 0$인 포트폴리오 $b \in \mathbb{R}^n$이 있다고 한다. $\Psi$는 [[fundamental-theorem-one-period|상태가격 벡터]] 전체의 집합이고,
$$
\overline{\Psi} = \{\psi \in \mathbb{R}^m : \psi \ge 0,\ D^T\psi = S\}
$$
로 쓴다. $\Psi \subseteq \overline{\Psi}$이다. 청구권과 복제는 [[replication-and-completeness|복제와 완비 시장]]의 것이다.

**초과복제.** $H \in \mathbb{R}^m$이 청구권일 때 $D\theta \ge H$인 포트폴리오 $\theta$를 $H$의 **초과복제 포트폴리오**(superhedge)라 한다.

모든 $H \in \mathbb{R}^m$에서 다음이 성립한다.

1. (**초과복제의 쌍대성**) $H$의 초과복제 포트폴리오의 비용 가운데 가장 작은 것이 있다. 이것을 $H$의 **초과복제 비용**이라 하고 $u(H)$로 쓴다. $\overline{\Psi}$의 원소가 $H$에 매기는 값 가운데 가장 큰 것도 있고, 둘은 같다. 곧
   $$
   \begin{aligned}
   u(H) &= \min\{\langle S, \theta \rangle : D\theta \ge H\} \\
   &= \max\{\langle \psi, H \rangle : \psi \in \overline{\Psi}\}
   \end{aligned}
   $$
   이다.
2. (아래쪽 값) $l(H) = -u(-H)$로 두면
   $$
   \begin{aligned}
   l(H) &= \max\{\langle S, \theta \rangle : D\theta \le H\} \\
   &= \min\{\langle \psi, H \rangle : \psi \in \overline{\Psi}\}
   \end{aligned}
   $$
   이고 $l(H) \le u(H)$이다. 등호가 성립하는 것은 정확히 $H$를 복제할 수 있을 때이고, 이때 두 값은 $H$의 무차익 가격이다.
3. (새 자산의 가격) $s$가 실수일 때, 본래의 $n$개 자산에 가격이 $s$이고 보수가 $H$인 자산 $n + 1$을 더한 시장을 생각하자. 이 시장에 차익거래가 없는 $s$ 전체의 집합은 $\{\langle \psi, H \rangle : \psi \in \Psi\}$이다. 이 집합은 $H$를 복제할 수 있으면 $\{u(H)\}$이고, 복제할 수 없으면 [[interval|열린구간]] $(l(H), u(H))$이다.
4. ($u$의 성질) $H, H' \in \mathbb{R}^m$이고 $c \ge 0$이 실수이며 $\eta \in \mathbb{R}^n$이면 다음이 성립한다.
   - (i) $H \le H'$이면 $u(H) \le u(H')$이다.
   - (ii) $u(H + H') \le u(H) + u(H')$이다.
   - (iii) $u(cH) = c\,u(H)$이다. 특히 $u(0) = 0$이다.
   - (iv) $u(H + D\eta) = u(H) + \langle S, \eta \rangle$이다.
   - (v) $H \ge 0$이고 $H \ne 0$이면 $u(H) > 0$이다.
:::

:::english
Let $m$, $n$ be natural numbers and $(S, D)$ a one-period finite market with $m$ states and $n$ assets. Assume that the market has no arbitrage and that there is a portfolio $b \in \mathbb{R}^n$ with $Db > 0$. $\Psi$ is the set of all state price vectors, and we write
$$
\overline{\Psi} = \{\psi \in \mathbb{R}^m : \psi \ge 0,\ D^T\psi = S\}.
$$
Then $\Psi \subseteq \overline{\Psi}$.

**Superhedging.** For a claim $H \in \mathbb{R}^m$, a portfolio $\theta$ with $D\theta \ge H$ is called a **superhedge** of $H$.

The following hold for every $H \in \mathbb{R}^m$.

1. (**Superhedging duality**) Among the costs of the superhedges of $H$ there is a smallest one. It is called the **superhedging cost** of $H$ and written $u(H)$. Among the values given to $H$ by the elements of $\overline{\Psi}$ there is a largest one, and the two are equal. That is,
   $$
   \begin{aligned}
   u(H) &= \min\{\langle S, \theta \rangle : D\theta \ge H\} \\
   &= \max\{\langle \psi, H \rangle : \psi \in \overline{\Psi}\}.
   \end{aligned}
   $$
2. (Lower value) Put $l(H) = -u(-H)$. Then
   $$
   \begin{aligned}
   l(H) &= \max\{\langle S, \theta \rangle : D\theta \le H\} \\
   &= \min\{\langle \psi, H \rangle : \psi \in \overline{\Psi}\}
   \end{aligned}
   $$
   and $l(H) \le u(H)$. Equality holds exactly when $H$ is attainable, and then both values are the no-arbitrage price of $H$.
3. (Prices of a new asset) For a real number $s$, consider the market obtained by adding to the $n$ assets an asset $n + 1$ with price $s$ and payoff $H$. The set of all $s$ for which this market has no arbitrage is $\{\langle \psi, H \rangle : \psi \in \Psi\}$. This set is $\{u(H)\}$ if $H$ is attainable, and the open interval $(l(H), u(H))$ if it is not.
4. (Properties of $u$) Let $H, H' \in \mathbb{R}^m$, let $c \ge 0$ be a real number and let $\eta \in \mathbb{R}^n$.
   - (i) If $H \le H'$, then $u(H) \le u(H')$.
   - (ii) $u(H + H') \le u(H) + u(H')$.
   - (iii) $u(cH) = c\,u(H)$. In particular $u(0) = 0$.
   - (iv) $u(H + D\eta) = u(H) + \langle S, \eta \rangle$.
   - (v) If $H \ge 0$ and $H \ne 0$, then $u(H) > 0$.
:::

## 직관

복제할 수 없는 청구권을 내주기로 한 사람이 어느 상태에서나 모자라지 않게 준비하려면 청구권보다 많이 주는 포트폴리오를 사 두면 됩니다. 그 가운데 가장 싼 것의 비용이 $u(H)$입니다. 반대로 $H$를 받기로 한 사람이 그것으로 갚을 수 있는 빚 가운데 지금 가장 많이 빌릴 수 있는 금액이 $l(H)$입니다.

누군가 $H$를 $u(H)$ 이상의 값에 사 준다면, 팔아서 받은 돈으로 초과복제 포트폴리오를 사면 됩니다. 어느 상태에서도 모자라지 않고, 복제할 수 없는 청구권이므로 남는 상태가 있습니다. 차익거래입니다. $l(H)$ 이하이면 반대로 $H$를 사는 쪽이 그렇게 합니다. 그 사이의 값에서는 차익거래가 생기지 않는다는 것이 (3)입니다.

(1)의 두 줄은 같은 수를 두 쪽에서 본 것입니다. 첫째 줄은 비용을 줄이는 문제이고 둘째 줄은 값을 매기는 문제이며, 서로의 쌍대 문제입니다. 초과복제 포트폴리오 하나는 위쪽 한계를, 상태가격 하나는 아래쪽 한계를 줍니다. 둘이 만나면 답이 맞다는 증거가 됩니다.

(1)의 둘째 줄에서 $\psi > 0$인 것만 쓰면 가장 큰 값이 없을 수 있습니다. (3)에서 구간의 끝이 빠지는 것이 그 때문입니다.

## 증명

:::idea
(1)은 부등식 꼴의 선형계획 문제와 그 쌍대 문제이다. $b$가 있으므로 앞 문제가 가능하고, 차익거래가 없으므로 뒤 문제가 가능하다. (3)은 $\overline{\Psi}$의 점과 $\Psi$의 점을 잇는 선분이 끝점 하나를 빼고 $\Psi$에 든다는 것을 쓴다.
:::

:::hint
(3)에서 $l(H) < s < u(H)$이면 값이 $s$보다 큰 $\Psi$의 원소와 $s$보다 작은 $\Psi$의 원소를 찾고, 둘을 잇는 선분 위에서 값이 $s$인 점을 찾으세요.
:::

:::proof
시장 항목, 기본정리 항목, 복제 항목의 번호를 각각 "시장의 (1)", "기본정리의 (1)", "복제의 (1)"처럼 쓴다. 기본정리의 (1)에 의해 $\Psi \ne \emptyset$이고, 따라서 $\overline{\Psi} \ne \emptyset$이다. $\psi \in \overline{\Psi}$이면 [[standard-inner-product|표준내적]]의 (4)에 의해 모든 $\theta \in \mathbb{R}^n$에서 $\langle S, \theta \rangle = \langle D^T\psi, \theta \rangle = \langle \psi, D\theta \rangle$이다.

**(1)의 증명.** 부등식 꼴의 [[linear-program|선형계획 문제]]
$$
\begin{aligned}
&\text{최대화} && \langle -S, \theta \rangle \\
&\text{조건} && -D\theta \le -H
\end{aligned}
$$
를 생각한다. 가능한 점은 $D\theta \ge H$인 $\theta$이다. 그 [[dual-linear-program|쌍대 문제]]는 $(-D)^T\psi = -S$이고 $\psi \ge 0$인 $\psi \in \mathbb{R}^m$ 위에서, 곧 $\overline{\Psi}$ 위에서 $\langle -H, \psi \rangle$를 최소화하는 문제이다.

$t = \max\{H_j/(Db)_j : 1 \le j \le m\}$([[maximum-of-finite-set|유한집합의 최댓값]])로 두면 모든 $j$에서 $t(Db)_j \ge H_j$이므로 $\theta = tb$는 앞 문제의 가능한 점이다. $\overline{\Psi} \ne \emptyset$이므로 쌍대 문제도 가능하다. [[strong-duality-theorem|강 쌍대성 정리]]의 (1)에 의해 두 문제에 최적해가 있고 최적값이 같다. 앞 문제의 최적값은 $-\min\{\langle S, \theta \rangle : D\theta \ge H\}$이고 쌍대 문제의 최적값은 $-\max\{\langle \psi, H \rangle : \psi \in \overline{\Psi}\}$이므로 (1)을 얻는다.

**(2)의 증명.** (1)을 $-H$에 쓰면 $u(-H)$는 $D\theta \ge -H$인 $\theta$의 비용의 최솟값이다. $\theta$를 $-\theta$로 바꾸면 조건은 $D\theta \le H$가 되고 비용은 부호가 바뀌므로 $-u(-H)$는 $D\theta \le H$인 $\theta$의 비용의 최댓값이다. 또 $u(-H) = \max\{-\langle \psi, H \rangle : \psi \in \overline{\Psi}\}$이므로 $-u(-H) = \min\{\langle \psi, H \rangle : \psi \in \overline{\Psi}\}$이다. 공집합이 아닌 집합의 최솟값과 최댓값이므로 $l(H) \le u(H)$이다.

$D\theta = H$인 $\theta$가 있으면 모든 $\psi \in \overline{\Psi}$에서 $\langle \psi, H \rangle = \langle S, \theta \rangle$이므로 $l(H) = u(H) = \langle S, \theta \rangle$이고, 이것은 복제의 (2)의 무차익 가격이다. 거꾸로 $l(H) = u(H)$이면 $\langle \psi, H \rangle$는 $\overline{\Psi}$에서, 따라서 $\Psi$에서 일정하므로 복제의 (3)에 의해 $H$를 복제할 수 있다.

**(3)의 증명.** 넓힌 시장의 가격벡터는 $S \frown se_1$이고 보수행렬 $D'$은 $D$의 오른쪽에 열 $H$를 붙인 것이다. $D'^T\psi$의 처음 $n$개 성분은 $D^T\psi$의 것이고 마지막 성분은 $\langle \psi, H \rangle$이므로(표준내적의 (3)), $\psi$가 넓힌 시장의 상태가격 벡터인 것은 정확히 $\psi \in \Psi$이고 $\langle \psi, H \rangle = s$일 때이다. 기본정리의 (1)에 의해 넓힌 시장에 차익거래가 없는 것은 정확히 $s \in I$일 때이다. 여기서 $I = \{\langle \psi, H \rangle : \psi \in \Psi\}$이다.

$H$를 복제할 수 있으면 (2)에 의해 $I = \{u(H)\}$이다.

$H$를 복제할 수 없다고 하자. $\psi \in \Psi$이면 복제의 (4)에 의해 $\langle \psi^-, H \rangle < \langle \psi, H \rangle < \langle \psi^+, H \rangle$인 $\psi^-, \psi^+ \in \Psi \subseteq \overline{\Psi}$가 있으므로 $l(H) < \langle \psi, H \rangle < u(H)$이다. 곧 $I \subseteq (l(H), u(H))$이다.

거꾸로 $l(H) < s < u(H)$라 하자. $\psi \in \Psi$를 하나 잡고 $v = \langle \psi, H \rangle$로 두며, $\langle \hat\psi, H \rangle = u(H)$인 $\hat\psi \in \overline{\Psi}$를 잡는다. $0 < t \le 1$인 $t$에 대하여 $\psi_t = t\psi + (1 - t)\hat\psi$는 기본정리의 (5)에 의해 $\Psi$의 원소이고
$$
\langle \psi_t, H \rangle = u(H) - t\bigl(u(H) - v\bigr)
$$
이다. $u(H) - v > 0$이므로 $t$를 $t \le 1$이고 $t(u(H) - v) < u(H) - s$인 양수로 잡으면 $\langle \psi_t, H \rangle > s$이다. 이 벡터를 $\alpha \in \Psi$라 하자. 같은 논법을 $-H$에 쓰면 $\langle \beta, H \rangle < s$인 $\beta \in \Psi$를 얻는다. 이제
$$
r = \frac{s - \langle \beta, H \rangle}{\langle \alpha, H \rangle - \langle \beta, H \rangle}
$$
은 $0 < r < 1$이고, $\gamma = (1 - r)\beta + r\alpha$는 $\Psi$가 [[convex-set|볼록집합]]이므로 $\Psi$의 원소이며 $\langle \gamma, H \rangle = s$이다. 따라서 $s \in I$이다.

**(4)의 증명.** 모두 (1)의 둘째 줄을 쓴다.

(i) $\psi \ge 0$이면 [[componentwise-order-on-rn|성분별 순서]]의 (4)에 의해 $\langle \psi, H \rangle \le \langle \psi, H' \rangle \le u(H')$이다. 모든 $\psi \in \overline{\Psi}$에서 그러하므로 $u(H) \le u(H')$이다.

(ii) $\psi \in \overline{\Psi}$이면 $\langle \psi, H + H' \rangle = \langle \psi, H \rangle + \langle \psi, H' \rangle \le u(H) + u(H')$이다.

(iii) $c = 0$이면 모든 값이 $0$이므로 $u(0) = 0$이다. $c > 0$이면 모든 $\psi \in \overline{\Psi}$에서 $\langle \psi, cH \rangle = c\langle \psi, H \rangle \le c\,u(H)$이고, $H$에서 최댓값을 주는 $\psi$에서 등호가 성립한다.

(iv) $\psi \in \overline{\Psi}$이면 $\langle \psi, H + D\eta \rangle = \langle \psi, H \rangle + \langle S, \eta \rangle$이므로 최댓값도 $\langle S, \eta \rangle$만큼 커진다.

(v) $\psi \in \Psi$를 하나 잡으면 성분별 순서의 (5)의 (ii)에 의해 $0 < \langle \psi, H \rangle \le u(H)$이다.
:::

## 예시와 반례

:::example[상태가 셋이고 자산이 둘인 시장]
$$
S = (1, 2), \quad D = \begin{pmatrix} 1 & 1 \\ 1 & 2 \\ 1 & 4 \end{pmatrix}
$$
이라 합시다. $\overline{\Psi}$는 $\psi_1 + \psi_2 + \psi_3 = 1$, $\psi_1 + 2\psi_2 + 4\psi_3 = 2$이고 $\psi \ge 0$인 벡터들입니다. 두 식에서 $\psi_1 = 2\psi_3$이므로
$$
\overline{\Psi} = \{(2a, 1 - 3a, a) : 0 \le a \le \tfrac{1}{3}\}
$$
입니다. $H = (0, 0, 2)$의 값은 $2a$이므로 $u(H) = \frac{2}{3}$, $l(H) = 0$입니다.

$\theta = (-\frac{2}{3}, \frac{2}{3})$의 보수는 $(0, \frac{2}{3}, 2) \ge H$이고 비용은 $-\frac{2}{3} + \frac{4}{3} = \frac{2}{3}$입니다. 따라서 가장 싼 초과복제 포트폴리오입니다. $H$를 새 자산으로 더해도 차익거래가 생기지 않는 가격은 $0 < s < \frac{2}{3}$입니다.
:::

:::counterexample[$Db > 0$인 포트폴리오가 없는 시장]
상태가 둘이고 자산이 하나인 시장 $S = e_1$, $D = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$은 $(1, 1) \in \Psi$이므로 차익거래가 없습니다. 둘째 상태에서는 어떤 포트폴리오도 $0$밖에 주지 않으므로 $H = (0, 1)$의 초과복제 포트폴리오가 없습니다. 이때 $\overline{\Psi} = \{(1, c) : c \ge 0\}$이고 $\langle \psi, H \rangle = c$에는 최댓값이 없습니다.
:::

## 확인 질문

:::check[$u(H) + u(-H)$가 $0$이라는 것은 무슨 뜻입니까?]
$u(H) = -u(-H) = l(H)$라는 뜻이므로, (2)에 의해 $H$를 복제할 수 있다는 것과 같습니다. 일반적으로는 $u(H) + u(-H) \ge u(0) = 0$입니다.
:::

:::check[완비 시장에서 (1)은 무엇이 됩니까?]
$\Psi$의 원소 $\psi$가 하나이고 모든 $H$를 복제할 수 있으므로 $u(H) = l(H) = \langle \psi, H \rangle$입니다. 가장 싼 초과복제 포트폴리오는 복제 포트폴리오입니다. $D\theta \ge H$이고 $D\theta \ne H$이면 시장의 (2)의 (ii)에 의해 비용이 더 크기 때문입니다.
:::
