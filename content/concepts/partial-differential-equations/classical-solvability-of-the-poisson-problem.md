---
title: 푸아송 방정식의 고전적 해의 존재
title_en: Classical Solvability of the Poisson Problem
aliases: [디리클레 문제의 고전적 해, 푸아송 문제의 풀이, classical solution of the Dirichlet problem, existence of classical solutions]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35J25", "35A09"]
level: undergrad
summary: "경계의 모든 점에 바깥에서 공을 붙일 수 있는 유계 영역에서, 오른쪽이 유계이고 충분히 매끄러우며 경계값이 매끄러운 함수에서 오면 푸아송 방정식의 디리클레 문제에 경계까지 연속인 고전적 해가 정확히 하나 있다는 것을 증명한다. 볼록한 영역과, 거기서 닫힌 공 몇 개를 도려낸 영역이 그런 영역이다."
requires: [boundary-continuity-by-barriers, interior-and-closure, boundary, open-ball, vector-fields-and-forms, l2-space-of-an-open-set, inhomogeneous-boundary-values-in-h1, convex-set, smooth-map-on-a-subset, supporting-hyperplane-theorem, square-integrable-functions-on-an-open-set, sobolev-space-h1, weak-solutions-near-smooth-data, difference-quotients-and-interior-regularity, classical-and-weak-solutions, vanishing-boundary-values-criterion, logarithmic-cutoffs-at-a-point]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Barrier Condition 을 만족하는 영역의 예 laplace.tex:4065–4132, 경계값이 연속일 때의 존재 정리(label PerronExistTh) laplace.tex:4236–4245"
    checked: original
    note: "출처는 오른쪽이 0 이고 경계값이 연속함수일 때를 페론 방법으로 푼다. 이 항목은 약한 해에서 출발하므로 오른쪽이 0 이 아니어도 되지만, 경계값이 폐포의 둘레에서 두 번 연속미분가능한 함수에서 온다고 가정한다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절 A review on the Laplace equation, Theorem 1.10 (p.12), Corollary 1.12 (p.14)"
    checked: original
    note: "약한 해가 있다는 것과 안쪽에서 매끄럽다는 것을 이어 고전적 해를 얻는 순서를 따랐다. 경계에서의 연속은 장벽함수로 따로 보인다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
바깥 공 조건은 [[boundary-continuity-by-barriers|장벽함수와 경계까지의 연속성]]의 것이다. $\overline{\Omega}$는 [[interior-and-closure|폐포]], $\partial\Omega$는 [[boundary|경계]], $C(q, s)$는 [[open-ball|닫힌 공]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], 경계값과 약한 해는 [[inhomogeneous-boundary-values-in-h1|0 이 아닌 경계값]]의 것이다.

1. (바깥 공 조건을 만족하는 열린집합) $O$가 $\mathbb{R}^n$의 열린집합이라 하자.
   - (i) $O$가 [[convex-set|볼록]]이면 $\partial O$의 모든 점에서 바깥 공 조건을 만족한다.
   - (ii) $q \in \mathbb{R}^n$이고 $s > 0$이면 $\mathbb{R}^n - C(q, s)$는 경계의 모든 점에서 바깥 공 조건을 만족한다.
   - (iii) 열린집합 $O_1, \dots, O_m$이 각각 자기 경계의 모든 점에서 바깥 공 조건을 만족하면 $O_1 \cap \dots \cap O_m$도 그렇다. 따라서 볼록 열린집합에서 반지름이 양수인 닫힌 공을 유한 개 뺀 집합은 경계의 모든 점에서 바깥 공 조건을 만족한다.
2. (고전적 해) $\Omega$가 $\mathbb{R}^n$의 유계 열린집합이고 $\partial\Omega$의 모든 점에서 바깥 공 조건을 만족한다고 하자. $f_0 : \Omega \to \mathbb{R}$는 유계이고 다음 가운데 하나를 만족한다고 하자.
   - (가) $n = 1$이고 $f_0$은 연속이다.
   - (나) $n = 2$이고 $f_0$은 두 번 연속미분가능하다.
   - (다) $n$은 임의의 자연수이고 $f_0$은 [[smooth-map-on-a-subset|매끄럽다]].

   $g$가 $\overline{\Omega}$를 포함하는 열린집합에서 두 번 연속미분가능한 실숫값 함수이면, 다음을 모두 만족하는 연속함수 $U : \overline{\Omega} \to \mathbb{R}$가 정확히 하나 있다. $U$는 $\Omega$에서 두 번 연속미분가능하고
   $$
   \begin{aligned}
   -\operatorname{lap} U(x) &= f_0(x) & &(x \in \Omega), \\
   U(x) &= g(x) & &(x \in \partial\Omega)
   \end{aligned}
   $$
   이다. (다)이면 $U$는 $\Omega$에서 매끄럽다.
3. (약한 해와 같다) (2)의 $U$에 대하여 $J_\Omega U$는 경계값이 $J_\Omega g$인 $-\operatorname{lap} u = J_\Omega f_0$의 디리클레 문제의 약한 해이다. 특히 모든 $j$에서 $\int_\Omega (\partial_jU)^2 < \infty$이다.
:::

:::english
1. (Open sets with the exterior ball condition) Let $O \subseteq \mathbb{R}^n$ be open. (i) If $O$ is convex, it satisfies the exterior ball condition at every point of $\partial O$. (ii) If $s > 0$, then $\mathbb{R}^n - C(q, s)$ satisfies it at every boundary point. (iii) If open sets $O_1, \dots, O_m$ each satisfy it at every point of their own boundary, so does $O_1 \cap \dots \cap O_m$. Hence a convex open set with finitely many closed balls of positive radius removed satisfies it at every boundary point.
2. (Classical solution) Let $\Omega \subseteq \mathbb{R}^n$ be bounded and open and satisfy the exterior ball condition at every point of $\partial\Omega$. Let $f_0 : \Omega \to \mathbb{R}$ be bounded, and suppose that (가) $n = 1$ and $f_0$ is continuous, or (나) $n = 2$ and $f_0$ is twice continuously differentiable, or (다) $n$ is arbitrary and $f_0$ is smooth. If $g$ is real-valued and twice continuously differentiable on an open set containing $\overline{\Omega}$, there is exactly one continuous $U : \overline{\Omega} \to \mathbb{R}$ that is twice continuously differentiable on $\Omega$ with $-\operatorname{lap} U = f_0$ in $\Omega$ and $U = g$ on $\partial\Omega$. In case (다), $U$ is smooth on $\Omega$.
3. (It is the weak solution) For $U$ as in (2), $J_\Omega U$ is the weak solution of $-\operatorname{lap} u = J_\Omega f_0$ with boundary value $J_\Omega g$. In particular $\int_\Omega (\partial_jU)^2 < \infty$ for every $j$.
:::

## 직관

이 정리는 지금까지 만든 것을 한 줄로 잇습니다. 먼저 방정식의 뜻을 넓혀 약한 해를 하나 얻습니다. 이 단계에는 영역이 어떻게 생겼는지가 상관없습니다. 다음에 안쪽의 정칙성을 써서 그 해를 안에서 두 번 연속미분가능한 함수가 준다는 것을 압니다. 마지막으로 장벽함수를 써서 그 함수가 경계에서 정해 준 값으로 이어진다는 것을 봅니다.

세 단계가 쓰는 가정은 서로 다릅니다. 첫 단계에는 오른쪽과 경계값이 에너지의 뜻으로 적당하면 되고, 둘째 단계에는 오른쪽이 안에서 매끄러워야 하며, 셋째 단계에는 경계의 모양이 필요합니다.

볼록한 영역의 경계점에서는 받침 초평면의 건너편이 모두 바깥이므로 공을 얼마든지 크게 붙일 수 있습니다. 둥근 구멍의 경계에서는 구멍 자체가 바깥의 공입니다.

## 증명

:::idea
존재는 약한 해, 안쪽의 정칙성, 장벽함수를 차례로 씁니다. 유일성은 고전적 해가 늘 약한 해라는 것과 약한 해의 유일성에서 나옵니다.
:::

:::hint
볼록한 $O$의 경계점 $p$에서 $\langle a, x - p \rangle \le 0$이 모든 $x \in O$에서 성립하는 $a \ne 0$을 잡았다고 합시다. 중심이 $p + a$인 공을 생각해 보세요.
:::

:::proof
**1의 증명.** (i) $p \in \partial O$라 하자. [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (3)에 의해 $a \ne 0$이 있어 모든 $x \in O$에서 $\langle a, x - p \rangle \le 0$이다. $z = p + a$, $R = \lVert a \rVert$로 두면 $\lVert p - z \rVert = R > 0$이고, $x \in O$이면
$$
\begin{aligned}
\lVert x - z \rVert^2 &= \lVert x - p \rVert^2 \\
&\quad - 2\langle a, x - p \rangle + \lVert a \rVert^2 \\
&\ge R^2
\end{aligned}
$$
이므로 $B(z, R) \cap O = \emptyset$이다.

(ii) $O = \mathbb{R}^n - C(q, s)$의 경계의 점 $p$는 $O$에 들지 않고 $O$의 점들의 극한이므로 $\lVert p - q \rVert = s$이다. $z = q$, $R = s$로 두면 된다.

(iii) $O = O_1 \cap \dots \cap O_m$이라 하고 $p \in \partial O$라 하자. $O$는 열린집합이므로 $p \notin O$이고, 따라서 $p \notin O_i$인 $i$가 있다. $p \in \overline{O} \subseteq \overline{O_i}$이므로 $p \in \partial O_i$이다. $O_i$가 $p$에서 만족하는 바깥 공 조건의 공은 $O_i$의 부분집합인 $O$와도 만나지 않는다. 마지막 문장은 (i)과 (ii)에서 나온다.

**2와 3의 증명.** $\Omega$가 공집합이면 $\overline{\Omega}$도 공집합이고 모두 분명하다. $f_0$은 유계인 연속함수이고 $\Omega$는 유계이므로 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (4)의 (ii)에 의해 $f_0 \in \mathcal{R}^2(\Omega)$이다. $g$와 그 편도함수는 $\overline{\Omega}$에서 유계이므로 $J_\Omega g$는 [[sobolev-space-h1|𝐇¹(Ω)]]의 원소이다.

*존재.* 0 이 아닌 경계값의 (1)에 의해 경계값이 $J_\Omega g$인 $-\operatorname{lap} u = J_\Omega f_0$의 약한 해 $u \in \mathbf{H}^1(\Omega)$가 있다. (가)나 (나)이면 [[weak-solutions-near-smooth-data|오른쪽 변이 매끄러운 곳의 약한 해]]의 (3)이나 (2)를 $V = \Omega$로 쓰고, (다)이면 [[difference-quotients-and-interior-regularity|차분몫과 안쪽 정칙성]]의 (4)의 (ii)를 쓴다. 어느 경우에나 두 번 연속미분가능한 $U_0 \in \mathcal{R}^2(\Omega)$가 있어 $u = J_\Omega U_0$이고 $\Omega$에서 $-\operatorname{lap} U_0 = f_0$이며, (다)이면 $U_0$은 매끄럽다. $\Omega$에서 $U = U_0$, $\partial\Omega$에서 $U = g$로 두자. $U$는 $\Omega$에서 연속이다. $p \in \partial\Omega$라 하자. 장벽함수와 경계까지의 연속성의 (3)의 (ii)에 의해 $\Omega$의 점 $x$가 $p$에 다가갈 때 $U(x) \to g(p)$이고, $\partial\Omega$의 점 $x$가 $p$에 다가갈 때도 $g$의 연속성에 의해 $U(x) = g(x) \to g(p)$이다. 따라서 $U$는 $p$에서도 연속이다.

*유일성과 (3).* $U$가 (2)의 조건을 모두 만족하는 아무 함수라 하자. $-\operatorname{lap} U = f_0 \in \mathcal{R}^2(\Omega)$이므로 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $\partial_jU \in \mathcal{R}^2(\Omega)$이고 $J_\Omega U$는 경계값이 $J_\Omega g$인 약한 해이다. 이것이 (3)이다. 그런 약한 해는 하나뿐이므로, $U$와 $U_1$이 모두 조건을 만족하면 $J_\Omega U = J_\Omega U_1$이다. 두 함수는 $\Omega$에서 연속이므로 거기서 같고(열린집합의 𝐋² 공간의 (2)의 (iii)), $\partial\Omega$에서는 둘 다 $g$이다.
:::

## 예시와 반례

:::example[정사각형과 구멍 뚫린 정사각형]
$\Omega = (0, 1) \times (0, 1)$은 볼록이므로 정리를 쓸 수 있습니다. $f_0 = 1$, $g = 0$이면 $\overline{\Omega}$에서 연속이고 네 변에서 $0$이며 안에서 $-\operatorname{lap} U = 1$인 $U$가 정확히 하나 있습니다. 그러나 $U$의 이계 편도함수가 모두 꼭짓점 $0$까지 연속으로 이어질 수는 없습니다. 변에서 $U = 0$이므로 이어진 $\partial_1\partial_1U$와 $\partial_2\partial_2U$의 꼭짓점에서의 값은 모두 $0$이어야 하는데, 안에서는 그 합이 $-1$이기 때문입니다. 정리가 경계에서는 연속만 말하는 까닭입니다.

정사각형에서 닫힌 원판 $C(q, s)$를 뺀 영역도 (1)의 (iii)에 의해 조건을 만족합니다. 원판이 변에 닿거나 변을 넘어가도 됩니다.
:::

:::counterexample[구멍이 점 하나이면 고전적 해가 없을 수 있다]
$n = 2$, $\Omega = B(0, 1) - \{0\}$이고 $f_0 = 0$, $g(x) = 1 - \lVert x \rVert^2$이라 합니다. 경계값은 원에서 $0$이고 $0$에서 $1$입니다. (2)의 $U$가 있다고 합시다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에는 경계에 관한 가정이 없으므로 $J_\Omega U$는 경계값이 $J_\Omega g$인 약한 해입니다. 한편 $g$는 원판의 경계에서 $0$이므로 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $J_{B(0, 1)}g \in \mathbf{H}^1_0(B(0, 1))$이고, [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (2)에 의해 $J_\Omega g \in \mathbf{H}^1_0(\Omega)$입니다. 따라서 $J_\Omega U$는 오른쪽과 경계값이 모두 $0$인 약한 해이고, $U$는 $\Omega$에서 $0$입니다. 이것은 $U$가 $0$에서 연속이고 $U(0) = 1$이라는 것과 모순입니다. $0$에서는 바깥 공 조건이 성립하지 않습니다.
:::

## 확인 질문

:::check[경계값이 경계 위의 연속함수로만 주어지면 이 증명을 그대로 쓸 수 있는가?]
쓸 수 없습니다. 첫 단계에서 경계값이 $\mathbf{H}^1(\Omega)$의 원소로 주어져야 합니다. 원판에서도 경계 위의 연속함수 가운데에는 에너지가 유한한 함수의 경계값이 아닌 것이 있습니다. 그런 경계값의 문제는 이 항목의 방법으로는 풀리지 않습니다.
:::

:::check[유일성에 바깥 공 조건이 쓰이는가?]
쓰이지 않습니다. 유일성의 증명은 아무 유계 열린집합에서나 통합니다. 조건이 필요한 곳은 약한 해가 경계의 점에서 경계값에 다가간다는 단계뿐입니다.
:::
