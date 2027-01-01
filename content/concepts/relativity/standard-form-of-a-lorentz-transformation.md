---
title: 로런츠 변환의 표준 분해
title_en: Standard Decomposition of a Lorentz Transformation
aliases: [로런츠 변환의 표준꼴, 회전 부스트 회전 분해, standard decomposition theorem, standard form of a Lorentz transformation]
kind: theorem
field: relativity
msc: ["83A05", "22E43", "15A23"]
level: undergrad
summary: 공간의 차원이 2 이상이면 제한 로런츠 변환은 모두 회전, 첫째 축 방향의 부스트, 회전의 차례로 한 곱이다. 부스트의 신속도는 변환의 첫 성분으로 정해진다. 두 회전을 얼마나 바꿀 수 있는지도 정확히 적는다.
requires: [lorentz-group, orthochronous-lorentz-group, lorentz-boost, boost-rotation-decomposition, rotation-group, rotation-group-is-path-connected, hyperbolic-tangent-and-inverses]
proof: full
sources:
  - ref: oblak-lorentz-celestial-sphere
    loc: "1.5절 Standard decomposition theorem, 식 (1.24)와 그 증명, p.14–15; 그 뒤의 Remark, p.16"
    checked: original
    note: "출처는 공간의 차원이 3 일 때, 첫 열의 공간 성분의 방향을 첫째 축으로 하는 정규직교 기저로 회전 R̄₁ 을 만들고 남은 행들로 회전 R̄₂ 를 만들어 R̄₁ΛR̄₂ 가 부스트임을 성분으로 확인한다. 분해가 여럿 있다고만 적고 얼마나 여럿인지는 적지 않는다. 이 항목은 부스트와 회전의 분해에서 바로 얻고, 두 분해가 같을 조건을 (3)에 적는다. p.16의 Remark 는 시공간의 차원이 3 이상이면 정리가 그대로 성립하고, 2 이면 공간의 회전이 없어 부스트뿐이라고 적는다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계(n = 1, χ = 0, 단위행렬)를 넣어 설명 문장 여섯과 인용 번호 하나를 고쳤다. 지휘자가 진술·증명과 예시의 행렬을 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이다. $\operatorname{diag}(1, R)$은 [[lorentz-group|로런츠 군]], $\operatorname{O}^{+}(1, n)$과 $\operatorname{SO}^{+}(1, n)$은 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]], 부스트 $L(\chi, \mathbf{e})$는 [[lorentz-boost|로런츠 부스트]], $\operatorname{O}(n)$과 $\operatorname{SO}(n)$은 [[rotation-group|직교군과 회전군]]의 것이다. $\mathbf{e}_1 = (1, 0, \dots, 0) \in \mathbb{R}^n$이다. $n \ge 2$이면
$$
\begin{aligned}
&L(\chi, \mathbf{e}_1) \\
&= \begin{pmatrix} \cosh \chi & \sinh \chi & \\ \sinh \chi & \cosh \chi & \\ & & I_{n-1} \end{pmatrix}
\end{aligned}
$$
이고, 적지 않은 성분은 $0$이다.

1. (분해) $n \ge 2$이고 $\Lambda \in \operatorname{SO}^{+}(1, n)$이면
   $$
   \begin{aligned}
   &\Lambda = \operatorname{diag}(1, R_1) \\
   &\qquad \cdot L(\chi, \mathbf{e}_1) \operatorname{diag}(1, R_2)
   \end{aligned}
   $$
   인 $R_1, R_2 \in \operatorname{SO}(n)$과 실수 $\chi \ge 0$이 있다. 거꾸로 이런 곱은 모두 $\operatorname{SO}^{+}(1, n)$의 원소이다. $\Lambda \in \operatorname{O}^{+}(1, n)$이면 $R_1 \in \operatorname{SO}(n)$, $R_2 \in \operatorname{O}(n)$, $\chi \ge 0$으로 이렇게 쓸 수 있다.
2. (신속도) $n \ge 2$이고 $\Lambda \in \operatorname{O}^{+}(1, n)$이면 (1)의 $\chi$는 $\cosh \chi = \Lambda_{0,0}$으로 정해진다. $\chi = 0$인 것은 정확히 $\Lambda = \operatorname{diag}(1, R)$인 $R \in \operatorname{O}(n)$이 있을 때이다.
3. (두 회전을 바꿀 수 있는 만큼) $n \ge 2$이고 $R_1, R_1', R_2, R_2' \in \operatorname{SO}(n)$이며 $\chi \ge 0$이라 하자. 두 곱
   $$
   \begin{aligned}
   &\operatorname{diag}(1, R_1) L(\chi, \mathbf{e}_1) \operatorname{diag}(1, R_2), \\
   &\operatorname{diag}(1, R_1') L(\chi, \mathbf{e}_1) \operatorname{diag}(1, R_2')
   \end{aligned}
   $$
   가 같은 것은 정확히 다음과 같은 $S \in \operatorname{SO}(n)$이 있을 때이다.
   $$
   R_1' = R_1 S, \qquad R_2' = S^{-1}R_2
   $$
   이고, $\chi > 0$이면 더하여 $S\mathbf{e}_1 = \mathbf{e}_1$이다.
4. (유일한 경우) $n \ge 2$이고 $\Lambda \in \operatorname{SO}^{+}(1, n)$이라 하자. (1)의 $R_1$, $R_2$가 하나로 정해지는 것은 정확히 $n = 2$이고 $\Lambda_{0,0} > 1$일 때이다.
5. ($n = 1$) $\operatorname{SO}^{+}(1, 1)$의 원소 $\Lambda$마다 $\Lambda = L(\chi, (1))$인 실수 $\chi$가 꼭 하나 있다. $\operatorname{SO}(1) = \{(1)\}$이므로 $\chi < 0$인 것은 (1)의 꼴로 쓸 수 없다.
:::

:::english
Let $n$ be a natural number. The matrices $\operatorname{diag}(1, R)$ are those of the Lorentz group, $\operatorname{O}^{+}(1, n)$ and $\operatorname{SO}^{+}(1, n)$ are the orthochronous and the restricted Lorentz groups, $L(\chi, \mathbf{e})$ is a boost, and $\operatorname{O}(n)$ and $\operatorname{SO}(n)$ are the orthogonal group and the rotation group. Put $\mathbf{e}_1 = (1, 0, \dots, 0) \in \mathbb{R}^n$. If $n \ge 2$, then
$$
\begin{aligned}
&L(\chi, \mathbf{e}_1) \\
&= \begin{pmatrix} \cosh \chi & \sinh \chi & \\ \sinh \chi & \cosh \chi & \\ & & I_{n-1} \end{pmatrix},
\end{aligned}
$$
where the entries not written are $0$.

1. (Decomposition) If $n \ge 2$ and $\Lambda \in \operatorname{SO}^{+}(1, n)$, there are $R_1, R_2 \in \operatorname{SO}(n)$ and a real number $\chi \ge 0$ with
   $$
   \begin{aligned}
   &\Lambda = \operatorname{diag}(1, R_1) \\
   &\qquad \cdot L(\chi, \mathbf{e}_1) \operatorname{diag}(1, R_2).
   \end{aligned}
   $$
   Conversely all such products belong to $\operatorname{SO}^{+}(1, n)$. If $\Lambda \in \operatorname{O}^{+}(1, n)$, it can be written in this way with $R_1 \in \operatorname{SO}(n)$, $R_2 \in \operatorname{O}(n)$ and $\chi \ge 0$.
2. (Rapidity) Let $n \ge 2$ and $\Lambda \in \operatorname{O}^{+}(1, n)$. The number $\chi$ in (1) is determined by $\cosh \chi = \Lambda_{0,0}$. We have $\chi = 0$ if and only if $\Lambda = \operatorname{diag}(1, R)$ for some $R \in \operatorname{O}(n)$.
3. (How far the two rotations can be changed) Let $n \ge 2$, $R_1, R_1', R_2, R_2' \in \operatorname{SO}(n)$ and $\chi \ge 0$. The two products
   $$
   \begin{aligned}
   &\operatorname{diag}(1, R_1) L(\chi, \mathbf{e}_1) \operatorname{diag}(1, R_2), \\
   &\operatorname{diag}(1, R_1') L(\chi, \mathbf{e}_1) \operatorname{diag}(1, R_2')
   \end{aligned}
   $$
   are equal if and only if there is $S \in \operatorname{SO}(n)$ such that
   $$
   R_1' = R_1 S, \qquad R_2' = S^{-1}R_2
   $$
   and, in case $\chi > 0$, also $S\mathbf{e}_1 = \mathbf{e}_1$.
4. (When it is unique) Let $n \ge 2$ and $\Lambda \in \operatorname{SO}^{+}(1, n)$. The matrices $R_1$ and $R_2$ in (1) are uniquely determined if and only if $n = 2$ and $\Lambda_{0,0} > 1$.
5. ($n = 1$) Every element of $\operatorname{SO}^{+}(1, 1)$ is $L(\chi, (1))$ for exactly one real number $\chi$. Since $\operatorname{SO}(1) = \{(1)\}$, those with $\chi < 0$ cannot be written in the form (1).
:::

## 직관

공간의 차원이 $2$ 이상이면, 공간의 축을 미리 돌려 놓아 부스트의 방향을 언제든 첫째 축으로 맞출 수 있습니다. 그래서 제한 로런츠 변환은 세 단계로 읽힙니다. 공간을 한 번 돌리고, 첫째 축을 따라 부스트하고, 다시 공간을 돌립니다. 회전이 아닌 것은 가운데의 $2 \times 2$ 칸 하나에 모두 모입니다.

이 분해의 쓸모는 계산을 줄이는 데 있습니다. 회전에 대해서는 이미 알고 있는 성질을 제한 로런츠 변환 전체에서 확인하려면, 첫째 축 방향의 부스트 하나에서만 더 확인하면 되는 일이 많습니다.

앞의 [[boost-rotation-decomposition|부스트와 회전으로의 분해]]는 꼭 한 가지였지만 여기서는 그렇지 않을 때가 많습니다. 첫째 축을 그대로 두는 회전은 $L(\chi, \mathbf{e}_1)$과 순서를 바꿀 수 있으므로, 왼쪽 회전에서 떼어 오른쪽 회전으로 옮겨도 곱이 같습니다. $\chi > 0$이면 그것이 바꿀 수 있는 전부라는 것이 (3)입니다.

## 증명

:::idea
$\Lambda = L_u\operatorname{diag}(1, R)$로 분해한 다음, $\mathbf{e}_1$을 부스트의 방향으로 보내는 회전 $Q$로 $L_u$를 첫째 축 방향의 부스트로 바꾼다. 유일성은 앞 분해의 유일성에서 나온다.
:::

:::hint
$\operatorname{diag}(1, Q)L(\chi, \mathbf{e}_1)\operatorname{diag}(1, Q)^{-1}$은 어느 방향의 부스트입니까?
:::

:::hint
(3)에서는 $\operatorname{diag}(1, S)L(\chi, \mathbf{e}_1) = L(\chi, \mathbf{e}_1)\operatorname{diag}(1, T)$가 되는 $S$, $T$를 찾으면 됩니다. 왼쪽을 부스트가 앞에 오게 고쳐 쓰십시오.
:::

:::proof
"부스트의 ($k$)"는 [[lorentz-boost|로런츠 부스트]], "분해의 ($k$)"는 [[boost-rotation-decomposition|부스트와 회전으로 분해하기]]의 번호이다. $L(\chi, \mathbf{e}_1)$의 성분은 부스트의 정의에서 $\mathbf{e} = \mathbf{e}_1$로 둔 것이다.

**(1)의 증명.** $\Lambda \in \operatorname{O}^{+}(1, n)$이라 하자. 분해의 (1)에 의해 $\Lambda = L_u\operatorname{diag}(1, R)$인 $u$와 $R \in \operatorname{O}(n)$이 있고, $\Lambda \in \operatorname{SO}^{+}(1, n)$이면 $R \in \operatorname{SO}(n)$이다. 부스트의 (2)에 의해 $L_u = L(\chi, \mathbf{e})$인 단위벡터 $\mathbf{e}$와 $\chi \ge 0$이 있다. $n \ge 2$이므로 [[rotation-group-is-path-connected|회전군의 경로연결성]]의 (1)의 (iii)과 (iv)에 의해 $Q\mathbf{e}_1 = \mathbf{e}$인 $Q \in \operatorname{SO}(n)$이 있다. 부스트의 (7)에 의해
$$
\begin{aligned}
L_u &= L(\chi, Q\mathbf{e}_1) \\
&= \operatorname{diag}(1, Q)L(\chi, \mathbf{e}_1) \\
&\qquad \cdot \operatorname{diag}(1, Q)^{-1}
\end{aligned}
$$
이므로 $R_1 = Q$, $R_2 = Q^{-1}R$이면 된다. 거꾸로 $\operatorname{diag}(1, R_1)$, $L(\chi, \mathbf{e}_1)$, $\operatorname{diag}(1, R_2)$는 모두 첫 성분이 양수이고 행렬식이 $1$인 로런츠 변환이므로 그 곱은 $\operatorname{SO}^{+}(1, n)$의 원소이다.

**(2)의 증명.** $\operatorname{diag}(1, R_2)$는 $e_0$을 고정하고 $\operatorname{diag}(1, R_1)$은 시간 성분을 바꾸지 않으므로, $\Lambda e_0$의 시간 성분 $\Lambda_{0,0}$은 $L(\chi, \mathbf{e}_1)e_0$의 시간 성분 $\cosh \chi$이다. [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (2)에 의해 $\chi \ge 0$은 $\cosh \chi$의 값으로 정해진다. $\chi = 0$이면 $L(0, \mathbf{e}_1) = I_{n+1}$이므로 $\Lambda = \operatorname{diag}(1, R_1R_2)$이고, 거꾸로 $\Lambda = \operatorname{diag}(1, R)$이면 $\cosh \chi = 1$이므로 $\chi = 0$이다.

**(3)의 증명.** $L = L(\chi, \mathbf{e}_1)$, $S = R_1^{-1}R_1'$, $T = R_2R_2'^{-1}$이라 하자. 두 곱이 같은 것은 정확히
$$
\operatorname{diag}(1, S)\,L = L\operatorname{diag}(1, T)
$$
일 때이다. 부스트의 (7)에 의해 왼쪽은 $L(\chi, S\mathbf{e}_1)\operatorname{diag}(1, S)$이다. 분해의 (1)에서 분해가 한 가지뿐이므로 이 등식은 정확히 $S = T$이고 두 부스트 $L(\chi, S\mathbf{e}_1)$과 $L(\chi, \mathbf{e}_1)$이 같을 때 성립한다. 두 부스트의 첫 열을 견주면 그것이 같은 것은 정확히 $\sinh \chi\, S\mathbf{e}_1 = \sinh \chi\, \mathbf{e}_1$일 때이다. $\chi = 0$이면 이 조건은 늘 성립하고, $\chi > 0$이면 $\sinh \chi > 0$이므로 $S\mathbf{e}_1 = \mathbf{e}_1$과 같다. $S$의 정의에서 $R_1' = R_1S$이고, $S = T$인 것은 $R_2' = S^{-1}R_2$인 것과 같다.

**(4)의 증명.** (3)에 의해 $R_1$, $R_2$가 하나로 정해지는 것은 정확히 (3)의 조건에 맞는 $S \in \operatorname{SO}(n)$이 $I_n$뿐일 때이다. (2)에 의해 $\Lambda_{0,0} > 1$인 것은 $\chi > 0$인 것과 같다.

$\chi = 0$이면 $S = \operatorname{diag}(-1, -1, 1, \dots, 1) \ne I_n$이 조건에 맞는다. $n \ge 3$이고 $\chi > 0$이면 $S = \operatorname{diag}(1, -1, -1, 1, \dots, 1) \ne I_n$이 조건에 맞는다. $n = 2$이고 $\chi > 0$이면 $S\mathbf{e}_1 = \mathbf{e}_1$인 직교행렬 $S$의 둘째 열은 $\mathbf{e}_1$과 직교하는 단위벡터이므로 $S = \operatorname{diag}(1, 1)$이거나 $S = \operatorname{diag}(1, -1)$이고, 행렬식이 $1$인 것은 $I_2$뿐이다.

**(5)의 증명.** 앞의 문장은 분해의 (6)이다. $n = 1$이면 $\operatorname{SO}(1)$의 원소는 $(1)$뿐이므로 (1)의 꼴의 곱은 $\chi \ge 0$인 $L(\chi, (1))$이고, 앞의 문장에 의해 $\chi < 0$인 것과 다르다.
:::

## 예시와 반례

:::example[두 부스트의 곱을 표준 분해하기]
$n = 2$에서 첫째 축 방향과 둘째 축 방향의 신속도 $\ln 2$인 부스트를 곱한
$$
\Lambda = \frac{1}{16}\begin{pmatrix} 25 & 12 & 15 \\ 15 & 20 & 9 \\ 12 & 0 & 20 \end{pmatrix}
$$
을 봅시다. $\cosh \chi = \frac{25}{16}$이고 $\sinh \chi = \frac{3\sqrt{41}}{16}$입니다. 첫 열의 공간 성분 $\frac{1}{16}(15, 12)$의 방향은 $\frac{1}{\sqrt{41}}(5, 4)$이므로
$$
\begin{aligned}
R_1 &= \frac{1}{\sqrt{41}}\begin{pmatrix} 5 & -4 \\ 4 & 5 \end{pmatrix}, \\
R_2 &= \frac{1}{\sqrt{41}}\begin{pmatrix} 4 & 5 \\ -5 & 4 \end{pmatrix}
\end{aligned}
$$
입니다. $n = 2$이고 $\chi > 0$이므로 (4)에 의해 이 $R_1$, $R_2$ 말고는 없습니다. $R_2$의 첫 행은 $\Lambda$의 첫 행의 공간 성분 $\frac{1}{16}(12, 15)$의 방향입니다.
:::

:::example[양 끝의 회전이 말하는 것]
$\chi > 0$이면 첫 열에서 $R_1\mathbf{e}_1$을, 첫 행에서 $R_2^{-1}\mathbf{e}_1$을 바로 읽을 수 있습니다.
$$
\begin{aligned}
\Lambda e_0 &= (\cosh \chi, \sinh \chi\, R_1\mathbf{e}_1), \\
\Lambda^T e_0 &= (\cosh \chi, \sinh \chi\, R_2^{-1}\mathbf{e}_1)
\end{aligned}
$$
이기 때문입니다. 두 방향은 $\Lambda$로 정해지고, 나머지 축을 어떻게 놓는지가 (3)의 $S$만큼 자유롭습니다.
:::

:::counterexample[공간이 3 차원이면 부스트 하나도 여러 가지로 분해된다]
$n = 3$이고 $\Lambda = L(\ln 2, \mathbf{e}_1)$이라 합시다. $R_1 = R_2 = I_3$이 한 분해이고, $S = \operatorname{diag}(1, -1, -1)$에 대하여 $R_1 = S$, $R_2 = S^{-1} = S$도 분해입니다. 첫째 축을 축으로 하는 회전은 모두 이런 $S$가 될 수 있습니다.
:::

:::counterexample[부스트가 없으면 회전을 나누는 방법이 정해지지 않는다]
$n = 2$이고 $\Lambda = \operatorname{diag}(1, R)$이면 $\chi = 0$입니다. 이때는 $R = R_1R_2$이기만 하면 되므로 $R_1$을 $\operatorname{SO}(2)$에서 아무렇게나 골라도 $R_2 = R_1^{-1}R$이 있습니다. $n = 2$에서 $R_1$, $R_2$가 하나로 정해지려면 $\chi > 0$이어야 합니다.
:::

## 확인 질문

:::check[(1)에서 $\chi \ge 0$ 대신 모든 실수 $\chi$를 허락하면 무엇이 달라지는가?]
$n \ge 2$이면 나타낼 수 있는 변환은 그대로이고 $\chi$가 부호만큼 덜 정해집니다. $S = \operatorname{diag}(-1, -1, 1, \dots, 1)$이면 $S\mathbf{e}_1 = -\mathbf{e}_1$이므로
$$
\begin{aligned}
&L(-\chi, \mathbf{e}_1) = L(\chi, -\mathbf{e}_1) \\
&= \operatorname{diag}(1, S)L(\chi, \mathbf{e}_1)\operatorname{diag}(1, S)^{-1}
\end{aligned}
$$
입니다. $n = 1$이면 $S\mathbf{e}_1 = -\mathbf{e}_1$인 $S \in \operatorname{SO}(1)$이 없어서 음수인 $\chi$가 꼭 필요합니다.
:::

:::check[$\Lambda$와 $\Lambda^{-1}$의 신속도 $\chi$는 같은가?]
같습니다. $\Lambda^{-1} = J\Lambda^TJ$의 첫 성분은 $\Lambda_{0,0}$과 같고, (2)에 의해 $\chi \ge 0$은 첫 성분으로 정해집니다.
:::
