---
title: 시간 방향을 지키는 로런츠 변환
title_en: Orthochronous Lorentz Transformations
aliases: [순시 로런츠 변환, 시간 방향을 보존하는 로런츠 변환, 제한 로런츠 군, 고유 순시 로런츠 군, orthochronous Lorentz group, proper orthochronous Lorentz group, restricted Lorentz group, time reversal]
kind: theorem
field: relativity
msc: ["83A05", "22E43"]
level: undergrad
summary: 로런츠 변환의 첫 성분의 절댓값은 1 이상이고, 그 부호가 양수인 것은 미래 벡터를 미래 벡터로 보내는 것과 같다. 이 부호는 군 준동형이므로 시간 방향을 지키는 변환은 지표 2 인 정규부분군을 이루고, 행렬식까지 1 인 것은 지표 4 인 정규부분군을 이룬다.
requires: [minkowski-form, causal-vectors, reversed-cauchy-schwarz-inequality, pseudo-orthonormal-basis, lorentz-group, closed-matrix-group, closed-set, continuous-map, matrix-space-metric, group-homomorphism, normal-subgroup, left-coset, lagrange-theorem, determinant-of-product, determinant-of-triangular-matrix]
proof: full
sources:
  - ref: oblak-lorentz-celestial-sphere
    loc: "1.3절 Subgroups of the Lorentz group, 식 (1.11)–(1.13), p.9; 식 (1.15)–(1.16), p.10; 1.6절 끝의 Remark, p.17"
    checked: original
    note: "출처는 (1.11)과 (1.12)에서 첫 성분의 절댓값이 1 이상임을 얻고, 첫 성분이 양수인 두 행렬의 곱의 첫 성분이 양수임을 (1.13)에서 코시–슈바르츠 부등식으로 계산한다. 이 항목은 같은 사실을 미래 벡터를 미래 벡터로 보낸다는 것에서 얻는다. 출처의 P 는 공간 좌표 셋의 부호를 모두 바꾼 diag(1, −1, −1, −1) 이다. 공간의 차원 n 이 짝수이면 이런 행렬의 행렬식은 1 이므로, 이 항목은 공간 좌표 하나의 부호만 바꾼 행렬을 쓴다. 출처도 p.17 에서 시공간의 차원이 홀수이면 공간 좌표의 부호를 모두 바꾼 행렬의 행렬식이 1 이라는 것을 들어 다른 행렬을 P 로 잡는다. 예시 '공간의 차원이 2일 때 공간 좌표의 부호를 모두 바꾸면'과 같은 대상이다."
  - ref: physlib-relativity
    loc: "Physlib/Relativity/LorentzGroup/ToVector.lean:65; Physlib/Relativity/LorentzGroup/Orthochronous/Basic.lean:35, 44, 48, 54, 175, 200"
    checked: original
    note: "출처는 orthochronous 를 첫 성분이 0 이상이라는 것으로 정의하고(35행), 첫 성분이 1 이상인 것과 같음을 보인다(54행). 200행은 이 부호를 원소가 둘인 군으로 가는 준동형으로 만든 것이다."
  - ref: giulini-rich-structure-minkowski
    loc: "2.2절, 시간의 방향에 관한 문단, p.7"
    checked: original
    note: "출처는 시간꼴 벡터의 시간의 방향이 둘이라는 것을 v·w > 0 이라는 동치관계의 두 동치류로 말한다. 로런츠 변환이 두 동치류를 통째로 지키거나 맞바꾼다는 것이 이 항목의 (2)에 해당한다."
  - ref: jovanovic-affine-geometry-relativity
    loc: "7.2절 Pseudo-Euclidean isometries, Proposition 21, p.17–18"
    checked: original
    note: "출처는 시공간의 차원이 2 일 때 형식을 지키는 행렬 전체가 네 조각으로 나뉜다는 것을 성분으로 보인다. 예시 '공간의 차원이 1일 때의 네 조각'과 같은 대상이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 행렬식이 1인 까닭의 근거와 경계에서 거짓이던 설명 문장 여섯을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$, 행렬 $J = \operatorname{diag}(-1, 1, \dots, 1)$, 표준기저 $e_0, \dots, e_n$은 [[minkowski-form|민코프스키 공간]]의 것이다. 미래 벡터와 과거 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], $\operatorname{O}(1, n)$과 $\operatorname{SO}(1, n)$은 [[lorentz-group|로런츠 군]]의 것이다. 행과 열의 번호는 $0$부터 $n$까지이고, $\Lambda_{0,0}$은 $\Lambda$의 첫 행 첫 열의 성분이다.

$$
\begin{aligned}
\operatorname{O}^{+}(1, n) &= \{\Lambda \in \operatorname{O}(1, n) : \Lambda_{0,0} > 0\}, \\
\operatorname{SO}^{+}(1, n) &= \operatorname{O}^{+}(1, n) \cap \operatorname{SO}(1, n)
\end{aligned}
$$
으로 둔다. $\operatorname{O}^{+}(1, n)$의 원소를 **시간 방향을 지키는**(orthochronous) 로런츠 변환이라 한다. $\operatorname{SO}^{+}(1, n)$을 **제한 로런츠 군**(restricted Lorentz group)이라 한다.

1. (첫 성분) $\Lambda \in \operatorname{O}(1, n)$이면 $\Lambda_{0,0} = -\eta(e_0, \Lambda e_0)$이고 $|\Lambda_{0,0}| \ge 1$이다. 등호가 성립하는 것은 정확히 $\Lambda e_0 = e_0$이거나 $\Lambda e_0 = -e_0$일 때이다.
2. (미래를 미래로) $\Lambda \in \operatorname{O}(1, n)$에 대하여 다음 넷은 서로 같은 말이다.
   - (가) $\Lambda \in \operatorname{O}^{+}(1, n)$이다.
   - (나) $\Lambda_{0,0} \ge 1$이다.
   - (다) $\Lambda x$가 미래 벡터인 미래 시간꼴 벡터 $x$가 있다.
   - (라) 모든 미래 벡터 $x$에서 $\Lambda x$는 미래 벡터이다.

   $\Lambda \notin \operatorname{O}^{+}(1, n)$이면 모든 미래 벡터 $x$에서 $\Lambda x$는 과거 벡터이다.
3. (부호는 준동형) $\Lambda \in \operatorname{O}(1, n)$에 $\Lambda_{0,0}$의 부호 $\sigma(\Lambda) \in \{1, -1\}$을 대응시키는 함수 $\sigma$는 $\operatorname{O}(1, n)$에서 곱셈군 $\{1, -1\}$로 가는 [[group-homomorphism|군 준동형]]이다. 따라서 $\operatorname{O}^{+}(1, n)$은 $\operatorname{O}(1, n)$의 정규부분군이고 지표는 $2$이다. $\Lambda \in \operatorname{O}^{+}(1, n)$이면 $\Lambda^T$와 $\Lambda^{-1}$도 $\operatorname{O}^{+}(1, n)$에 든다.
4. (네 조각) $\operatorname{SO}^{+}(1, n)$은 $\operatorname{O}(1, n)$의 정규부분군이고 지표는 $4$이다. $\operatorname{O}(1, n)$의 두 원소가 $\operatorname{SO}^{+}(1, n)$의 같은 왼쪽 잉여류에 드는 것은 정확히 두 원소의 행렬식이 같고 $\sigma$의 값이 같을 때이다. $P = \operatorname{diag}(1, -1, 1, \dots, 1)$이라 하면 $I_{n+1}$, $P$, $J$, $PJ$가 네 잉여류의 대표이고 $(\det, \sigma)$의 값은 차례로 $(1, 1)$, $(-1, 1)$, $(-1, -1)$, $(1, -1)$이다. 특히 $\operatorname{O}^{+}(1, n)$은 $\operatorname{SO}^{+}(1, n)$과 $\{P\Lambda : \Lambda \in \operatorname{SO}^{+}(1, n)\}$의 합집합이고 둘은 만나지 않는다.
5. (닫혀 있고 열려 있다) $\operatorname{O}^{+}(1, n)$과 $\operatorname{SO}^{+}(1, n)$은 [[closed-matrix-group|닫힌 행렬군]]이고, $\operatorname{O}(1, n)$에서 열린집합이면서 닫힌집합이다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$ on $\mathbb{R}^{1+n}$, the matrix $J = \operatorname{diag}(-1, 1, \dots, 1)$ and the standard basis $e_0, \dots, e_n$ are those of Minkowski space. Future and past vectors are as defined for its vectors, and $\operatorname{O}(1, n)$ and $\operatorname{SO}(1, n)$ are the Lorentz group and its subgroup of elements of determinant $1$. Rows and columns are numbered from $0$ to $n$, and $\Lambda_{0,0}$ is the entry of $\Lambda$ in the first row and first column.

Put
$$
\begin{aligned}
\operatorname{O}^{+}(1, n) &= \{\Lambda \in \operatorname{O}(1, n) : \Lambda_{0,0} > 0\}, \\
\operatorname{SO}^{+}(1, n) &= \operatorname{O}^{+}(1, n) \cap \operatorname{SO}(1, n).
\end{aligned}
$$
Elements of $\operatorname{O}^{+}(1, n)$ are called **orthochronous** Lorentz transformations, and $\operatorname{SO}^{+}(1, n)$ is called the **restricted Lorentz group**.

1. (First entry) If $\Lambda \in \operatorname{O}(1, n)$, then $\Lambda_{0,0} = -\eta(e_0, \Lambda e_0)$ and $|\Lambda_{0,0}| \ge 1$. Equality holds if and only if $\Lambda e_0 = e_0$ or $\Lambda e_0 = -e_0$.
2. (Future to future) For $\Lambda \in \operatorname{O}(1, n)$ the following four are equivalent.
   - (a) $\Lambda \in \operatorname{O}^{+}(1, n)$.
   - (b) $\Lambda_{0,0} \ge 1$.
   - (c) There is a future timelike vector $x$ such that $\Lambda x$ is a future vector.
   - (d) $\Lambda x$ is a future vector for every future vector $x$.

   If $\Lambda \notin \operatorname{O}^{+}(1, n)$, then $\Lambda x$ is a past vector for every future vector $x$.
3. (The sign is a homomorphism) The function $\sigma$ that assigns to $\Lambda \in \operatorname{O}(1, n)$ the sign $\sigma(\Lambda) \in \{1, -1\}$ of $\Lambda_{0,0}$ is a group homomorphism from $\operatorname{O}(1, n)$ to the multiplicative group $\{1, -1\}$. Hence $\operatorname{O}^{+}(1, n)$ is a normal subgroup of $\operatorname{O}(1, n)$ of index $2$. If $\Lambda \in \operatorname{O}^{+}(1, n)$, then $\Lambda^T$ and $\Lambda^{-1}$ also belong to $\operatorname{O}^{+}(1, n)$.
4. (Four pieces) $\operatorname{SO}^{+}(1, n)$ is a normal subgroup of $\operatorname{O}(1, n)$ of index $4$. Two elements of $\operatorname{O}(1, n)$ lie in the same left coset of $\operatorname{SO}^{+}(1, n)$ if and only if they have the same determinant and the same value of $\sigma$. With $P = \operatorname{diag}(1, -1, 1, \dots, 1)$, the matrices $I_{n+1}$, $P$, $J$, $PJ$ represent the four cosets, and their values of $(\det, \sigma)$ are $(1, 1)$, $(-1, 1)$, $(-1, -1)$, $(1, -1)$, respectively. In particular $\operatorname{O}^{+}(1, n)$ is the disjoint union of $\operatorname{SO}^{+}(1, n)$ and $\{P\Lambda : \Lambda \in \operatorname{SO}^{+}(1, n)\}$.
5. (Closed and open) $\operatorname{O}^{+}(1, n)$ and $\operatorname{SO}^{+}(1, n)$ are closed matrix groups, and they are both open and closed in $\operatorname{O}(1, n)$.
:::

## 직관

로런츠 변환은 빛의 원뿔을 원뿔로 보냅니다. 원뿔은 미래 쪽과 과거 쪽의 두 조각이고 원점에서만 닿아 있으므로, 변환은 두 조각을 저마다 지키거나 통째로 맞바꿉니다. 미래 벡터의 일부만 과거로 보내는 일은 없습니다. 그래서 벡터 하나, 예컨대 $e_0$이 어디로 가는지만 보면 됩니다. $\Lambda e_0$의 시간 성분이 바로 $\Lambda_{0,0}$입니다.

직교군 $\operatorname{O}(n)$은 행렬식의 부호로 두 조각이 됩니다. 로런츠 군에는 시간의 방향을 뒤집는지와 전체의 방향을 뒤집는지의 두 부호가 있어 네 조각이 됩니다. 시계가 거꾸로 가지 않고 거울에 비치지도 않은 두 좌표계 사이의 변환은 그 가운데 단위행렬이 든 조각, 곧 $\operatorname{SO}^{+}(1, n)$에 있습니다.

$\Lambda_{0,0}$은 $1$과 $-1$ 사이의 값을 갖지 못합니다. 그래서 행렬을 조금씩 바꾸어서는 양수인 쪽에서 음수인 쪽으로 넘어갈 수 없습니다. (5)가 이것을 위상의 말로 적은 것입니다.

## 증명

:::idea
시간꼴 벡터 $x$가 미래로 가면, 다른 미래 벡터 $y$에서 $\eta(\Lambda x, \Lambda y) = \eta(x, y) < 0$이므로 $\Lambda y$도 미래로 간다. 그러면 시간 방향을 지키는 변환의 곱은 시간 방향을 지키고, 나머지는 $-\Lambda$를 생각하면 된다.
:::

:::hint
역 코시–슈바르츠 부등식의 (1)에 따르면, 시간꼴 벡터와 인과 벡터의 $\eta$의 부호를 보면 둘이 모두 미래이거나 모두 과거인지를 알 수 있습니다. 로런츠 변환은 $\eta$의 값을 바꾸지 않습니다.
:::

:::proof
"군의 ($k$)"는 [[lorentz-group|로런츠 군]], "역의 ($k$)"는 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]], "벡터의 ($k$)"는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 번호이다.

**(1)의 증명.** $\Lambda_{0,0}$은 $\Lambda$의 첫 열 $\Lambda e_0$의 시간 성분이므로 [[minkowski-form|민코프스키 공간]]의 (1)에 의해 $-\eta(\Lambda e_0, e_0)$이다. $q(\Lambda e_0) = q(e_0) = -1$이므로 [[pseudo-orthonormal-basis|유사정규직교 기저]]의 (6)에서 나머지가 나온다.

**(2)의 증명.** (가)와 (나)는 (1)에 의해 같다. (가)이면 $q(\Lambda e_0) = -1$이고 $\Lambda e_0$의 시간 성분이 양수이므로 $x = e_0$에서 (다)가 성립한다. (다)의 $x$가 있다고 하고 $y$가 미래 벡터라 하자. 군의 (4)에 의해 $\Lambda x$는 시간꼴이고 $\Lambda y$는 인과 벡터이다. 역의 (1)의 (ii)에 의해 $\eta(\Lambda x, \Lambda y) = \eta(x, y) < 0$이고, $\Lambda x$가 미래 벡터이므로 같은 곳에 의해 $\Lambda y$도 미래 벡터이다. 곧 (라)이다. (라)이면 $\Lambda e_0$이 미래 벡터이므로 그 시간 성분 $\Lambda_{0,0}$은 양수이고 (가)이다.

$\Lambda \notin \operatorname{O}^{+}(1, n)$이면 (1)에 의해 $\Lambda_{0,0} < 0$이다. $-\Lambda$는 $q$를 보존하므로 로런츠 변환이고 $(-\Lambda)_{0,0} > 0$이므로, 모든 미래 벡터 $x$에서 $-\Lambda x$는 미래 벡터이다. 벡터의 (3)에 의해 $\Lambda x$는 과거 벡터이다.

**(3)의 증명.** $\Lambda, \Lambda' \in \operatorname{O}(1, n)$이라 하자. $\sigma(\Lambda)\Lambda$와 $\sigma(\Lambda')\Lambda'$은 $\operatorname{O}^{+}(1, n)$의 원소이므로 (2)의 (라)에 의해 그 곱 $\sigma(\Lambda)\sigma(\Lambda')\Lambda\Lambda'$은 미래 벡터를 미래 벡터로 보낸다. 따라서 이 곱의 첫 성분 $\sigma(\Lambda)\sigma(\Lambda')(\Lambda\Lambda')_{0,0}$은 양수이고 $\sigma(\Lambda\Lambda') = \sigma(\Lambda)\sigma(\Lambda')$이다. $\operatorname{O}^{+}(1, n)$은 $\sigma$의 핵이므로 [[normal-subgroup|정규부분군]]의 (4)에 의해 정규부분군이다. $\Lambda^{-1}\Lambda' \in \operatorname{O}^{+}(1, n)$인 것은 정확히 $\sigma(\Lambda) = \sigma(\Lambda')$일 때이므로 [[left-coset|잉여류]]의 (3)에 의해 왼쪽 잉여류는 $\sigma$의 값으로 갈린다. $\sigma(I_{n+1}) = 1$이고 $\sigma(J) = -1$이므로 [[lagrange-theorem|지표]]는 $2$이다. 군의 (2)에 의해 $\Lambda^T \in \operatorname{O}(1, n)$이고 $(\Lambda^T)_{0,0} = \Lambda_{0,0}$이다. $\Lambda^{-1}$은 부분군의 원소의 역원이므로 든다.

**(4)의 증명.** $\operatorname{SO}^{+}(1, n)$은 두 정규부분군의 교집합이므로 정규부분군의 (5)에 의해 정규부분군이다. $\Lambda^{-1}\Lambda' \in \operatorname{SO}^{+}(1, n)$인 것은 정확히 $\det \Lambda = \det \Lambda'$이고 $\sigma(\Lambda) = \sigma(\Lambda')$일 때이다. [[determinant-of-product|행렬식]]과 $\sigma$가 모두 준동형이기 때문이다. 따라서 잉여류는 $(\det, \sigma)$의 값으로 갈린다. $P$는 군의 (6)에 의해 로런츠 변환이고, [[determinant-of-triangular-matrix|대각행렬의 행렬식]]에 의해 $\det P = \det J = -1$이며 $\sigma(P) = 1$, $\sigma(J) = -1$이다. $PJ$의 값은 두 값의 곱이다. 네 대표의 값은 서로 다르고 가능한 값은 넷뿐이므로 지표는 $4$이다. $\operatorname{O}^{+}(1, n)$은 $\sigma$의 값이 $1$인 두 잉여류의 합집합이다.

**(5)의 증명.** [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (ii)에 의해 $\Lambda$에서의 값이 $\Lambda_{0,0}$인 함수 $\operatorname{O}(1, n) \to \mathbb{R}$는 [[continuous-map|연속]]이고, 같은 항목의 (4)의 (i)에 의해 $\det$도 연속이다. (2)에 의해 $\operatorname{O}^{+}(1, n)$은 $\operatorname{O}(1, n)$에서 $\Lambda_{0,0} > 0$인 곳이면서 $\Lambda_{0,0} \ge 1$인 곳이므로 열린집합이면서 [[closed-set|닫힌집합]]이다. 군의 (3)에 의해 $\operatorname{SO}(1, n)$도 $\det \Lambda > 0$인 곳이면서 $\det \Lambda \ge 1$인 곳이므로 그렇고, 교집합 $\operatorname{SO}^{+}(1, n)$도 그렇다. 군의 (2)와 닫힌 행렬군의 (3)의 (ii)에 의해 두 군은 닫힌 행렬군이다.
:::

## 예시와 반례

:::example[공간의 차원이 1일 때의 네 조각]
$n = 1$이면 로런츠 군의 (8)의 행렬에서 $\Lambda_{0,0} = \varepsilon \cosh \chi$이므로 $\sigma$의 값은 $\varepsilon$입니다. 따라서 $\operatorname{SO}^{+}(1, 1)$은 $\begin{pmatrix} \cosh \chi & \sinh \chi \\ \sinh \chi & \cosh \chi \end{pmatrix}$ 꼴 전체이고, 나머지 세 조각은 여기에 $P = \operatorname{diag}(1, -1)$, $J = \operatorname{diag}(-1, 1)$, $PJ = -I_2$를 곱한 것입니다.
:::

:::example[공간의 차원이 2일 때 공간 좌표의 부호를 모두 바꾸면]
$n = 2$에서 $\operatorname{diag}(1, -1, -1)$의 행렬식은 $1$이고 첫 성분은 양수이므로 $\operatorname{SO}^{+}(1, 2)$의 원소입니다. 평면을 반 바퀴 돌린 것이기 때문입니다. $n = 3$이면 $\operatorname{diag}(1, -1, -1, -1)$의 행렬식이 $-1$이므로 $\operatorname{SO}^{+}(1, 3)$에 들지 않습니다. (4)에서 부호 하나만 바꾼 $P$를 쓰면 $n$이 짝수인지 홀수인지 따질 일이 없습니다.
:::

:::counterexample[행렬식이 1이어도 시간 방향을 뒤집을 수 있다]
$n = 1$에서 $-I_2$는 행렬식이 $1$인 로런츠 변환이지만 $(1, 0)$을 $(-1, 0)$으로 보냅니다. 거꾸로 $P = \operatorname{diag}(1, -1)$은 시간 방향을 지키지만 행렬식이 $-1$입니다. 두 부호는 서로를 정하지 않습니다.
:::

:::counterexample[공간꼴 벡터로는 시간 방향을 판정할 수 없다]
(2)의 (다)에서 $x$는 시간꼴이어야 합니다. $n = 1$에서 $\Lambda = \frac{1}{4}\begin{pmatrix} 5 & -3 \\ -3 & 5 \end{pmatrix}$은 $\operatorname{SO}^{+}(1, 1)$의 원소이지만, 공간꼴 벡터 $(1, 2)$를 $\frac{1}{4}(-1, 7)$로 보내어 시간 성분의 부호를 바꿉니다.
:::

## 확인 질문

:::check[시간 방향을 뒤집는 두 변환의 곱은 어떤가?]
$\sigma$가 준동형이므로 $\sigma(\Lambda\Lambda') = (-1)(-1) = 1$이고 시간 방향을 지킵니다. 미래 벡터가 과거로 갔다가 다시 미래로 돌아오는 것입니다.
:::

:::check[$\Lambda_{0,0} = 1$인 로런츠 변환은 어떤 것인가?]
(1)에 의해 $\Lambda e_0 = e_0$이므로, 로런츠 군의 (6)에 의해 직교행렬 $Q$로 $\Lambda = \operatorname{diag}(1, Q)$입니다. 곧 시간은 그대로 두고 공간만 돌리거나 뒤집는 변환입니다.
:::
