---
title: 라그랑주 방정식의 좌표 불변성
title_en: Coordinate Invariance of Lagrange's Equations
aliases: [라그랑주 방정식의 좌표 바꾸기, 점변환과 라그랑주 방정식, 질량 행렬의 변환, invariance of Lagrange's equations, point transformation, change of coordinates in Lagrangian mechanics]
kind: theorem
field: mechanics
msc: ["70H03", "70H33"]
level: undergrad
summary: 좌표를 바꾸어 적은 라그랑지언의 라그랑주 방정식은 처음 라그랑주 방정식의 양변의 차에 좌표변환의 야코비 행렬의 전치를 곱한 것이다. 그래서 야코비 행렬이 가역이면 어느 좌표에서 라그랑지언을 적어 미분해도 같은 운동을 얻는다. 새 좌표의 수가 더 적으면 방정식의 차가 새 좌표가 움직이는 방향에 수직이라는 것만 남는다.
requires: [natural-lagrangian, open-set-in-metric-space, k-times-continuously-differentiable, total-derivative, transpose, kernel-and-range, diffeomorphism-of-open-sets, chain-rule-along-a-curve, rules-for-k-times-continuously-differentiable-maps, jacobian-matrix, curves-and-mean-value-inequality, symmetry-of-mixed-partial-derivatives, kernel-and-range-of-adjoint, quadratic-form, positive-definite-matrix]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "1.1.2 소절, 식 (1.9)–(1.11)과 그 뒤의 문단 (p.25); 1.2.1 소절, 식 (1.14)–(1.16) (pp.26–27); 6.1절, 식 (6.7) 뒤의 상자 (p.109)"
    checked: original
    note: "출처는 시각에도 의존하는 점변환을 다루고, 두 라그랑지언의 작용이 대응하는 곡선에서 같고 고정된 끝점이 고정된 끝점으로 가므로 정류점이 일대일로 대응한다고 논한다. 이 항목은 시각에 의존하지 않는 변환만 다루고, 작용을 쓰지 않고 방정식의 양변의 차를 연쇄법칙으로 직접 계산한다. 그래서 새 좌표의 수가 다른 경우도 같은 항등식에서 읽는다. 극좌표의 예는 출처의 식 (1.15), (1.16)과 같은 계산이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처의 절 이름과 쪽수, 경계 경우에서 거짓이던 직관과 예의 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 라그랑지언, 라그랑주 방정식과 그 해, 곡선이 $\mathcal{D}$ 안에 있다는 것, 자연 라그랑지언과 그 에너지는 [[natural-lagrangian|자연 라그랑지언과 라그랑주 방정식]]의 것이다. $\Omega$는 $\mathbb{R}^m$의 [[open-set-in-metric-space|열린집합]]이고 $\psi : \Omega \to \mathbb{R}^n$은 두 번 연속미분가능하다([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]). $u \in \Omega$에서의 [[total-derivative|전미분]] $D\psi(u)$의 $n \times m$ 행렬도 $D\psi(u)$로 쓰고 그 [[transpose|전치행렬]]을 $D\psi(u)^T$로 쓴다.

**바꾼 라그랑지언.** $\mathcal{L}$이 $\mathbb{R}^{1+2n}$의 열린집합 $\mathcal{D}$ 위의 라그랑지언일 때, $u \in \Omega$이고 $(t, \psi(u), D\psi(u)w) \in \mathcal{D}$인 $(t, u, w) \in \mathbb{R}^{1+2m}$ 전체의 집합을 $\tilde{\mathcal{D}}$라 하고, $\tilde{\mathcal{D}}$에서
$$
\begin{aligned}
&\tilde{\mathcal{L}}(t, u, w) \\
&\quad = \mathcal{L}\bigl(t, \psi(u), D\psi(u)w\bigr)
\end{aligned}
$$
로 정한다. $\tilde{\mathcal{L}}$을 $\psi$로 **바꾼 라그랑지언**이라 한다. 다음이 성립한다.

1. (바꾼 라그랑지언) $\tilde{\mathcal{D}}$는 열린집합이고 $\tilde{\mathcal{L}}$은 $\tilde{\mathcal{D}}$ 위의 라그랑지언이며
   $$
   \begin{aligned}
   &\tilde{\mathcal{L}}_w(t, u, w) \\
   &\; = D\psi(u)^T\mathcal{L}_v\bigl(t, \psi(u), \\
   &\qquad\qquad D\psi(u)w\bigr)
   \end{aligned}
   $$
   이다. $k$가 자연수이고 $\mathcal{L}$이 $k$번, $\psi$가 $k + 1$번 연속미분가능하면 $\tilde{\mathcal{L}}$은 $k$번 연속미분가능하다.
2. (항등식) $u : I \to \mathbb{R}^m$이 $\tilde{\mathcal{D}}$ 안에 있는 두 번 연속미분가능한 곡선이라 하고 $q = \psi \circ u$라 하자. $q$는 $\mathcal{D}$ 안에 있는 두 번 연속미분가능한 곡선이고 $q' = D\psi(u)u'$이며
   $$
   \begin{aligned}
   &\bigl(\tilde{\mathcal{L}}_w(t, u, u')\bigr)' \\
   &\quad - \tilde{\mathcal{L}}_u(t, u, u') \\
   &= D\psi(u)^T\Bigl(\bigl(\mathcal{L}_v(t, q, q')\bigr)' \\
   &\qquad\qquad - \mathcal{L}_q(t, q, q')\Bigr)
   \end{aligned}
   $$
   이다.
3. (해의 관계) (2)의 $u$와 $q$에 대하여 다음이 성립한다.
   - (i) $q$가 $\mathcal{L}$의 라그랑주 방정식의 해이면 $u$는 $\tilde{\mathcal{L}}$의 라그랑주 방정식의 해이다.
   - (ii) $u$가 $\tilde{\mathcal{L}}$의 라그랑주 방정식의 해인 것은 정확히, 모든 $t \in I$에서 벡터 $(\mathcal{L}_v(t, q, q'))' - \mathcal{L}_q(t, q, q')$이 $D\psi(u(t))$의 [[kernel-and-range|상]]의 모든 원소와 직교할 때이다.
   - (iii) 모든 $t \in I$에서 $D\psi(u(t)) : \mathbb{R}^m \to \mathbb{R}^n$이 전사이면, $u$가 $\tilde{\mathcal{L}}$의 해인 것은 정확히 $q$가 $\mathcal{L}$의 해일 때이다. $m = n$이고 $D\psi(u(t))$가 모두 가역이면 그렇다.
4. (좌표 바꾸기) $m = n$이고 $V$가 $\mathbb{R}^n$의 열린집합이며 $\psi$가 $\Omega$에서 $V$로의 두 번 연속미분가능한 [[diffeomorphism-of-open-sets|미분동형]]이라 하자. 구간 $I$ 위의 $\tilde{\mathcal{L}}$의 해 $u$에 $\psi \circ u$를 대응시키는 것은, $I$ 위의 $\tilde{\mathcal{L}}$의 해 전체에서 값이 모두 $V$에 있는 $I$ 위의 $\mathcal{L}$의 해 전체로의 전단사이다.
5. (자연 라그랑지언) $\mathcal{L}$이 $\mathbb{R}^n$의 열린집합 $U$에서 질량 행렬이 $\mathsf{G}$, 퍼텐셜 에너지가 $W$, 에너지가 $E$인 자연 라그랑지언이고, $\psi$가 세 번 연속미분가능하며 모든 $u \in \Omega$에서 $\psi(u) \in U$이고 $D\psi(u)$가 단사라 하자. 그러면 $\tilde{\mathcal{L}}$은 $\Omega$에서 질량 행렬이
   $$
   \begin{aligned}
   &\tilde{\mathsf{G}}(u) \\
   &\; = D\psi(u)^T\,\mathsf{G}(\psi(u))\,D\psi(u)
   \end{aligned}
   $$
   이고 퍼텐셜 에너지가 $W \circ \psi$인 자연 라그랑지언이며, 그 에너지의 $u \frown w$에서의 값은 $E(\psi(u), D\psi(u)w)$이다. $k$가 $2$ 이상인 정수이고 $\mathsf{G}$의 성분과 $W$가 $k$번, $\psi$가 $k + 1$번 연속미분가능하면 $\tilde{\mathsf{G}}$의 성분과 $W \circ \psi$는 $k$번 연속미분가능하다.
:::

:::english
Let $n$, $m$ be natural numbers; Lagrangians, Lagrange's equation and its solutions, curves lying in $\mathcal{D}$, natural Lagrangians and their energies are those of the item on natural Lagrangians. Let $\Omega \subseteq \mathbb{R}^m$ be open and $\psi : \Omega \to \mathbb{R}^n$ twice continuously differentiable. Write $D\psi(u)$ also for the $n \times m$ matrix of the total derivative and $D\psi(u)^T$ for its transpose.

Given a Lagrangian $\mathcal{L}$ on an open $\mathcal{D} \subseteq \mathbb{R}^{1+2n}$, let $\tilde{\mathcal{D}}$ be the set of all $(t, u, w) \in \mathbb{R}^{1+2m}$ with $u \in \Omega$ and $(t, \psi(u), D\psi(u)w) \in \mathcal{D}$, and put $\tilde{\mathcal{L}}(t, u, w) = \mathcal{L}(t, \psi(u), D\psi(u)w)$ on it: the Lagrangian transformed by $\psi$. The following hold.

1. (Transformed Lagrangian) $\tilde{\mathcal{D}}$ is open, $\tilde{\mathcal{L}}$ is a Lagrangian on $\tilde{\mathcal{D}}$, and $\tilde{\mathcal{L}}_w(t, u, w) = D\psi(u)^T\mathcal{L}_v(t, \psi(u), D\psi(u)w)$. If $k$ is a natural number, $\mathcal{L}$ is $k$ times and $\psi$ is $k + 1$ times continuously differentiable, then $\tilde{\mathcal{L}}$ is $k$ times continuously differentiable.
2. (Identity) Let $u : I \to \mathbb{R}^m$ be a twice continuously differentiable curve lying in $\tilde{\mathcal{D}}$ and $q = \psi \circ u$. Then $q$ is a twice continuously differentiable curve lying in $\mathcal{D}$, $q' = D\psi(u)u'$, and $(\tilde{\mathcal{L}}_w(t, u, u'))' - \tilde{\mathcal{L}}_u(t, u, u') = D\psi(u)^T\bigl((\mathcal{L}_v(t, q, q'))' - \mathcal{L}_q(t, q, q')\bigr)$.
3. (Relation of solutions) For $u$ and $q$ as in (2): (i) if $q$ solves Lagrange's equation of $\mathcal{L}$, then $u$ solves that of $\tilde{\mathcal{L}}$; (ii) $u$ solves Lagrange's equation of $\tilde{\mathcal{L}}$ if and only if for every $t \in I$ the vector $(\mathcal{L}_v(t, q, q'))' - \mathcal{L}_q(t, q, q')$ is orthogonal to every element of the range of $D\psi(u(t))$; (iii) if $D\psi(u(t)) : \mathbb{R}^m \to \mathbb{R}^n$ is surjective for every $t \in I$, then $u$ is a solution for $\tilde{\mathcal{L}}$ if and only if $q$ is a solution for $\mathcal{L}$. This is the case if $m = n$ and all $D\psi(u(t))$ are invertible.
4. (Change of coordinates) Let $m = n$, let $V \subseteq \mathbb{R}^n$ be open and $\psi$ a twice continuously differentiable diffeomorphism from $\Omega$ to $V$. Then sending $u$ to $\psi \circ u$ is a bijection from the solutions for $\tilde{\mathcal{L}}$ on an interval $I$ to the solutions for $\mathcal{L}$ on $I$ with all values in $V$.
5. (Natural Lagrangians) Let $\mathcal{L}$ be the natural Lagrangian on an open $U \subseteq \mathbb{R}^n$ with mass matrix $\mathsf{G}$, potential energy $W$ and energy $E$, and let $\psi$ be three times continuously differentiable with $\psi(u) \in U$ and $D\psi(u)$ injective for all $u \in \Omega$. Then $\tilde{\mathcal{L}}$ is the natural Lagrangian on $\Omega$ with mass matrix $\tilde{\mathsf{G}}(u) = D\psi(u)^T\mathsf{G}(\psi(u))D\psi(u)$ and potential energy $W \circ \psi$, and its energy at $u \frown w$ is $E(\psi(u), D\psi(u)w)$. If $k \ge 2$ is an integer, the entries of $\mathsf{G}$ and $W$ are $k$ times and $\psi$ is $k + 1$ times continuously differentiable, then the entries of $\tilde{\mathsf{G}}$ and $W \circ \psi$ are $k$ times continuously differentiable.
:::

## 직관

평면에서 움직이는 질점의 운동방정식을 극좌표로 적으려면 두 길이 있습니다. 하나는 $x'' = \cdots$, $y'' = \cdots$에 $x = r\cos\varphi$, $y = r\sin\varphi$를 넣고 두 번 미분한 뒤 $r''$과 $\varphi''$에 대해 푸는 것입니다. 다른 하나는 운동에너지와 퍼텐셜 에너지만 극좌표로 적고 라그랑주 방정식을 세우는 것입니다. 둘째 길에서는 한 번 미분한 속도만 바꾸어 적으면 됩니다. 이 항목은 둘째 길이 첫째 길과 같은 답을 준다는 것을 보입니다.

뉴턴 방정식 $\mathsf{M}y'' = -\operatorname{grad} W(y)$에서 $\mathsf{M}$을 새 좌표의 질량 행렬로, $y$를 새 좌표로 바꾸기만 해서는 옳은 식이 되지 않습니다. 새 좌표의 가속도가 옛 좌표의 가속도의 일차식이 아니기 때문입니다. 라그랑주 방정식은 그 차이를 스스로 만들어 냅니다. (2)의 항등식이 그 까닭입니다. 방정식의 양변의 차는 야코비 행렬의 전치를 곱해서 변하고, 이계도함수에서 나오는 여분의 항은 모두 지워집니다.

(2)에서 $m = n$을 요구하지 않은 것이 뒤의 두 경우를 한꺼번에 줍니다. $D\psi$가 가역이면 전치도 가역이어서 한쪽이 $0$인 것과 다른 쪽이 $0$인 것이 같습니다. $m < n$이면 $\psi$는 큰 공간 안의 곡선이나 곡면을 매개화하고, 새 방정식은 처음 방정식의 $n$개의 식 가운데 그 곡선이나 곡면을 따라가는 방향의 $m$개만 담습니다((3)의 (ii)).

## 증명

:::idea
$\tilde{\mathcal{L}}_w = D\psi(u)^T\mathcal{L}_v$를 곡선을 따라 미분하면 $D\psi(u)^T(\mathcal{L}_v)'$과, $D\psi(u)$를 미분한 항이 나온다. $\tilde{\mathcal{L}}_u$에는 $D\psi(u)^T\mathcal{L}_q$와, $D\psi(u)w$를 $u$로 미분한 항이 나온다. 뒤의 두 항은 $\psi$의 이계 편도함수의 순서를 바꾸면 같으므로 빼면 없어진다.
:::

:::hint
$\tilde{\mathcal{L}}_{w_i} = \langle \mathcal{L}_v, \partial_i\psi(u) \rangle$이다. 곡선을 따라 $\partial_i\psi(u(t))$를 미분하면 무엇이 되는가?
:::

:::hint
$\tilde{\mathcal{L}}_{u_i}$를 구할 때 $\mathcal{L}$의 둘째 자리 $\psi(u)$와 셋째 자리 $\sum_j w_j\,\partial_j\psi(u)$가 모두 $u_i$에 따라 달라진다.
:::

:::proof
아래에서 "연쇄법칙 (n)", "규칙 (n)"은 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]], [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 번호이다. [[jacobian-matrix|야코비 행렬]]의 (2), (3)에 의해 $D\psi(u)$의 $i$번째 열은 $\partial_i\psi(u)$이고 $D\psi(u)w = \sum_{j=1}^{m} w_j\,\partial_j\psi(u)$이다. 따라서 $z \in \mathbb{R}^n$에 대하여 $D\psi(u)^Tz$의 $i$번째 성분은 $\langle z, \partial_i\psi(u) \rangle$이다.

**(1)** $u \in \Omega$인 $(t, u, w)$ 전체의 집합 $\mathcal{D}_0$은 $\mathbb{R}^{1+2m}$의 열린집합이다. $\Psi(t, u, w) = (t, \psi(u), D\psi(u)w)$로 정한 $\Psi : \mathcal{D}_0 \to \mathbb{R}^{1+2n}$의 성분은 $t$, $\psi$의 성분, $w_j$와 $\psi$의 편도함수의 곱의 합이므로, $\psi$가 $k + 1$번 연속미분가능하면 규칙 (1), (2), (4), (5)에 의해 $k$번 연속미분가능하다. 특히 $\Psi$는 연속이므로 $\tilde{\mathcal{D}} = \Psi^{-1}(\mathcal{D})$는 열린집합이다. 합성 $\tilde{\mathcal{L}} = \mathcal{L} \circ \Psi$는 규칙 (5)에 의해 연속미분가능하고, $\mathcal{L}$이 $k$번, $\psi$가 $k + 1$번 연속미분가능하면 $k$번 연속미분가능하다. $w_i$만 움직이면 $\Psi$의 마지막 자리만 $\partial_i\psi(u)$의 방향으로 움직이므로 연쇄법칙 (2)에 의해 $\tilde{\mathcal{L}}_{w_i} = \langle \mathcal{L}_v \circ \Psi, \partial_i\psi(u) \rangle$이다. 이것이 적힌 식이다. $\mathcal{L}_v$, $\Psi$, $\partial_i\psi$가 연속미분가능하므로 $\tilde{\mathcal{L}}_w$도 연속미분가능하고 $\tilde{\mathcal{L}}$은 라그랑지언이다.

**(2)** 연쇄법칙 (1)에 의해 $q' = D\psi(u)u' = \sum_{j} u_j'\,\partial_j\psi(u)$이다. $u_j'$은 연속미분가능하고, $\partial_j\psi$가 연속미분가능하므로 $\partial_j\psi(u(t))$는 연쇄법칙 (1)에 의해 미분가능하며 도함수가 연속이다. 따라서 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)에 의해 $q'$은 연속미분가능하고 $q$는 두 번 연속미분가능하다. $(t, q, q') = \Psi(t, u, u') \in \mathcal{D}$이므로 $q$는 $\mathcal{D}$ 안에 있다.

$i \in \{1, \dots, m\}$을 고정한다. $\mathcal{L}_v$, $\mathcal{L}_q$를 $(t, q(t), q'(t))$에서의 값이라 하자. (1)의 식에 의해 $\tilde{\mathcal{L}}_{w_i}(t, u, u') = \langle \mathcal{L}_v, \partial_i\psi(u) \rangle$이고, 연쇄법칙 (1)로 $\partial_i\psi(u(t))$를 미분하면
$$
\begin{aligned}
&\bigl(\tilde{\mathcal{L}}_{w_i}(t, u, u')\bigr)' \\
&= \langle (\mathcal{L}_v)', \partial_i\psi(u) \rangle \\
&\quad + \Bigl\langle \mathcal{L}_v,\ \sum_{j=1}^{m} u_j'\,\partial_j\partial_i\psi(u) \Bigr\rangle
\end{aligned}
$$
이다. 한편 $(t, u, w)$에서 $u_i$만 움직이면 $\Psi$의 둘째 자리는 $\partial_i\psi(u)$로, 셋째 자리는 $\sum_j w_j\,\partial_i\partial_j\psi(u)$로 변하므로 연쇄법칙 (2)에 의해
$$
\begin{aligned}
&\tilde{\mathcal{L}}_{u_i}(t, u, u') \\
&= \langle \mathcal{L}_q, \partial_i\psi(u) \rangle \\
&\quad + \Bigl\langle \mathcal{L}_v,\ \sum_{j=1}^{m} u_j'\,\partial_i\partial_j\psi(u) \Bigr\rangle
\end{aligned}
$$
이다. $\psi$의 성분은 두 번 연속미분가능하므로 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 $\partial_j\partial_i\psi = \partial_i\partial_j\psi$이다. 두 식을 빼면 $\langle (\mathcal{L}_v)' - \mathcal{L}_q, \partial_i\psi(u) \rangle$이고, 이것은 적힌 식의 $i$번째 성분이다.

**(3)** (i)은 (2)에서 바로 나온다. $z = (\mathcal{L}_v)' - \mathcal{L}_q$라 하면 (2)에 의해 $u$가 $t$에서 $\tilde{\mathcal{L}}$의 방정식을 만족하는 것은 $D\psi(u)^Tz = 0$인 것과 같고, 이것은 [[kernel-and-range-of-adjoint|상과 핵의 직교 관계]]의 (7)의 첫 식에 의해 $z$가 $D\psi(u)$의 상과 직교하는 것과 같다. 이것이 (ii)이다. 상이 $\mathbb{R}^n$이면 $\langle z, z \rangle = 0$에서 $z = 0$이므로 (iii)이 나온다.

**(4)** $D\psi(u)$는 열린집합 사이의 미분동형의 (1)에 의해 모두 가역이다. $u$가 $I$ 위의 $\tilde{\mathcal{L}}$의 해이면 (3)의 (iii)에 의해 $\psi \circ u$는 값이 $V$에 있는 $\mathcal{L}$의 해이다. $\psi$가 단사이므로 이 대응은 단사이다. $q$가 값이 모두 $V$에 있는 $I$ 위의 $\mathcal{L}$의 해이면 $u = \psi^{-1} \circ q$라 하자. $\psi^{-1}$은 두 번 연속미분가능하므로 (2)의 증명의 첫 문단과 같이 $u$는 두 번 연속미분가능하다. $q = \psi \circ u$에서 $q' = D\psi(u)u'$이므로 $\Psi(t, u, u') = (t, q, q') \in \mathcal{D}$이고 $u$는 $\tilde{\mathcal{D}}$ 안에 있다. (3)의 (iii)에 의해 $u$는 $\tilde{\mathcal{L}}$의 해이다.

**(5)** [[quadratic-form|쌍선형 형식과 이차형식]]의 (5)에 의해 $\tilde{\mathsf{G}}(u)$는 대칭행렬이고
$$
\begin{aligned}
&\langle \mathsf{G}(\psi(u))D\psi(u)w, D\psi(u)w \rangle \\
&\quad = \langle \tilde{\mathsf{G}}(u)w, w \rangle
\end{aligned}
$$
이다. $w \ne 0$이면 $D\psi(u)$가 단사이므로 $D\psi(u)w \ne 0$이고 왼쪽은 양수이다. 따라서 $\tilde{\mathsf{G}}(u)$는 [[positive-definite-matrix|양의 정부호]]이다. $\tilde{\mathsf{G}}$의 성분은 $\psi$의 편도함수와 $\mathsf{G}$의 성분에 $\psi$를 합성한 것의 곱의 합이므로 마지막 문장은 규칙 (2), (5)에서 나오고, $k = 2$이면 $\tilde{\mathsf{G}}$의 성분과 $W \circ \psi$가 두 번 연속미분가능하다는 것이다. 위의 식을 $\mathcal{L}$과 $E$의 식에 넣으면 나머지가 나온다.
:::

## 예시와 반례

:::example[극좌표]
질량이 $m_0$인 질점이 평면 $\mathbb{R}^2$에서 $\mathcal{L}(q, v) = \tfrac{1}{2}m_0\lVert v \rVert^2 - W(q)$로 움직인다고 합시다. $\Omega = \{(r, \varphi) : r > 0\}$에서 $\psi(r, \varphi) = (r\cos\varphi, r\sin\varphi)$라 하면
$$
D\psi(r, \varphi) = \begin{pmatrix} \cos\varphi & -r\sin\varphi \\ \sin\varphi & r\cos\varphi \end{pmatrix}
$$
의 행렬식은 $r > 0$이므로 가역입니다. $\tilde{\mathsf{G}} = \operatorname{diag}(m_0, m_0r^2)$이고, $\tilde{W} = W \circ \psi$로 쓰면 라그랑주 방정식은
$$
\begin{aligned}
m_0\bigl(r'' - r(\varphi')^2\bigr) &= -\partial_1\tilde{W}(r, \varphi), \\
(m_0r^2\varphi')' &= -\partial_2\tilde{W}(r, \varphi)
\end{aligned}
$$
입니다. $\psi$는 단사가 아니지만 (3)의 (iii)에는 단사가 필요하지 않습니다. $W$가 원점까지의 거리만의 함수이면 둘째 식에서 $m_0r^2\varphi'$이 일정합니다.
:::

:::counterexample[좌표의 수를 줄이면 거꾸로는 성립하지 않는다]
$n = 2$, $m = 1$이고 $\mathcal{L}(q, v) = \tfrac{1}{2}\lVert v \rVert^2 - q_2$, $\psi(s) = (s, 0)$이라 합시다. $\tilde{\mathcal{L}}(s, w) = \tfrac{1}{2}w^2$이므로 $u(t) = t$는 바꾼 라그랑지언의 해입니다. 그러나 $q(t) = (t, 0)$에서 $q_2'' = 0$이고 방정식은 $q_2'' = -1$이므로 $q$는 처음 방정식의 해가 아닙니다. 방정식의 차 $(0, 1)$은 $D\psi$의 상, 곧 첫째 축과 직교합니다. (3)의 (ii)가 말하는 대로입니다.
:::

## 확인 질문

:::check[$\psi$가 두 번 연속미분가능하다는 것은 증명의 어디에서 쓰였는가?]
세 곳입니다. $\tilde{\mathcal{L}}$의 셋째 자리에 $D\psi(u)$가 있으므로 $\tilde{\mathcal{L}}$이 연속미분가능하려면 $\psi$의 편도함수가 연속미분가능해야 합니다. $u$가 두 번 연속미분가능할 때 $q = \psi \circ u$도 그렇다는 것과, 이계 편도함수의 순서를 바꾸는 것에도 쓰였습니다.
:::

:::check[극좌표에서 질량 행렬이 자리에 따라 달라지는데 왜 해는 직선 운동($W = 0$일 때)인가?]
질량 행렬 $\operatorname{diag}(m_0, m_0r^2)$은 좌표를 바꾸어 생긴 것입니다. (3)의 (iii)에 의해 $(r, \varphi)$의 해를 $\psi$로 옮기면 $q'' = 0$의 해, 곧 등속 직선 운동(또는 정지)입니다. $r'' = r(\varphi')^2$의 오른쪽은 힘이 아니라 좌표에서 생긴 항입니다. 질량 행렬이 상수가 아니라는 것만 보고 힘이 있다고 할 수는 없습니다.
:::
