---
title: 장벽함수와 경계까지의 연속성
title_en: Barriers and Continuity up to the Boundary
aliases: [장벽함수, 바깥 공 조건, barrier function, exterior ball condition, exterior sphere condition]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35J25", "35B51"]
level: undergrad
summary: "경계의 점에 영역 밖에서 공을 하나 붙일 수 있으면, 그 점에서 0 이고 영역에서 0 이상인 장벽함수를 식으로 적을 수 있다. 오른쪽이 유계인 푸아송 방정식의 약한 해를 이 함수와 비교해, 해가 그 경계점에서 실제로 경계값에 다가간다는 것을 증명한다."
requires: [open-set-in-metric-space, interior-and-closure, boundary, open-ball, vector-fields-and-forms, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, weak-maximum-principle-for-weak-solutions, weak-solution-of-the-dirichlet-problem, inhomogeneous-boundary-values-in-h1, smooth-map-on-a-subset, mean-value-theorem, harmonic-function-in-rn, weak-derivatives-of-classical-functions, classical-and-weak-solutions, lipschitz-functions-of-l2-elements, logarithmic-cutoffs-at-a-point]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Barrier Condition 의 정의 laplace.tex:4054–4063, 바깥에서 닿는 공으로 만든 장벽 laplace.tex:4065–4100"
    checked: original
    note: "출처의 장벽은 조화함수(기본해)이고 페론 방법의 해에 쓴다. 이 항목은 오른쪽이 0 이 아닌 방정식의 약한 해에 쓰므로 라플라시안이 음수로 떨어져 있는 거듭제곱 꼴을 쓴다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "Corollary 4.18 의 증명 (pp.113–114, exterior ball condition), Lemma 1.14 (p.15)"
    checked: original
    note: "Corollary 4.18 의 증명은 바깥 공 조건과 지수함수 꼴의 장벽을 비선형 방정식의 점성해에 쓴다. 약한 해를 식으로 적은 함수와 비교하는 방법은 Lemma 1.14 의 것과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 유계 [[open-set-in-metric-space|열린집합]]이고 $\overline{\Omega}$는 [[interior-and-closure|폐포]], $\partial\Omega$는 [[boundary|경계]]이다. $B(z, R)$는 [[open-ball|열린 공]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. $\mathcal{R}^2(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], 원소 사이의 $u \le v$와 $|f| \le M_0$은 [[weak-maximum-principle-for-weak-solutions|약한 해의 비교 원리]], 약한 해는 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]], 경계값이 $g$라는 말은 [[inhomogeneous-boundary-values-in-h1|0 이 아닌 경계값]]의 것이다. $\overline{\Omega}$를 포함하는 열린집합에서 정의된 $g$에 대해서도, $g$를 $\Omega$로 제한한 함수가 주는 원소를 $J_\Omega g$로 쓴다.

**바깥 공 조건.** $\mathbb{R}^n$의 열린집합 $O$(유계가 아니어도 된다)와 $p \in \partial O$에 대하여, $\lVert p - z \rVert = R > 0$이고 $B(z, R) \cap O = \emptyset$인 점 $z$와 실수 $R$가 있을 때 $O$가 $p$에서 중심 $z$, 반지름 $R$인 공으로 **바깥 공 조건**(exterior ball condition)을 만족한다고 한다.

아래에서 $\Omega$는 $p \in \partial\Omega$에서 중심 $z$, 반지름 $R$인 공으로 바깥 공 조건을 만족한다. 실수 $D$는 모든 $x \in \Omega$에서 $\lVert x - z \rVert \le D$를 만족하고, $M_0 \ge 0$이다. $x \ne z$에서
$$
w(x) = \frac{M_0D^{n+2}}{2n}\Bigl(\frac{1}{R^n} - \frac{1}{\lVert x - z \rVert^n}\Bigr)
$$
로 둔다. 이 $w$를 이 항목에서 $p$의 **장벽함수**(barrier)라 한다.

1. (장벽함수) $z \notin \overline{\Omega}$이고 $w$는 $\mathbb{R}^n - \{z\}$에서 [[smooth-map-on-a-subset|매끄럽다]]. $w(p) = 0$이고, $\overline{\Omega}$의 모든 점 $x$에서
   $$
   0 \le w(x) \le \frac{M_0D^{n+2}}{2R^{n+1}}\lVert x - p \rVert
   $$
   이며, $\Omega$의 모든 점에서 $-\operatorname{lap} w \ge M_0$이다.
2. (끼우기) $f \in \mathbf{L}^2(\Omega)$이고 $|f| \le M_0$이며 $u \in \mathbf{H}^1_0(\Omega)$가 $-\operatorname{lap} u = f$의 디리클레 문제의 약한 해이면 $-J_\Omega w \le u \le J_\Omega w$이다.
3. (경계까지의 연속)
   - (i) (2)의 $u$가 연속함수 $U \in \mathcal{R}^2(\Omega)$로 주어지면, 곧 $u = J_\Omega U$이면, $\Omega$의 모든 점에서 $|U(x)| \le w(x)$이다. 따라서 $x \in \Omega$가 $p$에 다가갈 때 $U(x)$는 $0$으로 수렴한다.
   - (ii) $g$가 $\overline{\Omega}$를 포함하는 열린집합에서 두 번 연속미분가능한 실숫값 함수이고, $f \in \mathbf{L}^2(\Omega)$가 어떤 실수 $M$에서 $|f| \le M$을 만족하며, $u \in \mathbf{H}^1(\Omega)$가 경계값이 $J_\Omega g$인 $-\operatorname{lap} u = f$의 약한 해라 하자. $u$가 연속함수 $U \in \mathcal{R}^2(\Omega)$로 주어지면, $x \in \Omega$가 $p$에 다가갈 때 $U(x)$는 $g(p)$로 수렴한다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be bounded and open.

**Exterior ball condition.** Let $O \subseteq \mathbb{R}^n$ be open, possibly unbounded, and $p \in \partial O$. If there are a point $z$ and a real $R$ with $\lVert p - z \rVert = R > 0$ and $B(z, R) \cap O = \emptyset$, we say that $O$ satisfies the exterior ball condition at $p$ with the ball of centre $z$ and radius $R$.

Let $\Omega$ satisfy the exterior ball condition at $p \in \partial\Omega$ with centre $z$ and radius $R$, let $\lVert x - z \rVert \le D$ for all $x \in \Omega$, and let $M_0 \ge 0$. For $x \ne z$ put
$$
w(x) = \frac{M_0D^{n+2}}{2n}\Bigl(\frac{1}{R^n} - \frac{1}{\lVert x - z \rVert^n}\Bigr).
$$

1. (Barrier) $z \notin \overline{\Omega}$, $w$ is smooth on $\mathbb{R}^n - \{z\}$, $w(p) = 0$, and $0 \le w(x) \le \frac{M_0D^{n+2}}{2R^{n+1}}\lVert x - p \rVert$ for $x \in \overline{\Omega}$. At every point of $\Omega$ we have $-\operatorname{lap} w \ge M_0$.
2. (Squeezing) If $f \in \mathbf{L}^2(\Omega)$, $|f| \le M_0$, and $u \in \mathbf{H}^1_0(\Omega)$ is the weak solution of the Dirichlet problem $-\operatorname{lap} u = f$, then $-J_\Omega w \le u \le J_\Omega w$.
3. (Continuity up to the boundary) (i) If $u$ in (2) is given by a continuous $U \in \mathcal{R}^2(\Omega)$, then $|U(x)| \le w(x)$ on $\Omega$, so $U(x) \to 0$ as $x \in \Omega$ tends to $p$. (ii) Let $g$ be real-valued and twice continuously differentiable on an open set containing $\overline{\Omega}$, let $|f| \le M$ for some real $M$, and let $u \in \mathbf{H}^1(\Omega)$ be the weak solution of $-\operatorname{lap} u = f$ with boundary value $J_\Omega g$. If $u$ is given by a continuous $U \in \mathcal{R}^2(\Omega)$, then $U(x) \to g(p)$ as $x \in \Omega$ tends to $p$.
:::

## 직관

약한 해에서 "경계에서 $0$"은 시험함수로 어림할 수 있다는 뜻이고, 경계의 점에서 값을 읽는다는 뜻이 아닙니다. 그러니 안쪽에서 연속함수 $U$를 얻었더라도, $x$가 경계의 점 $p$로 갈 때 $U(x)$가 $0$으로 가는지는 따로 물어야 합니다.

답을 얻는 방법은 해 위에 뚜껑을 씌우는 것입니다. 해보다 작지 않고 $p$에서 $0$으로 내려오는 함수 $w$가 있으면, 해는 그 아래에 눌려 $p$에서 $0$으로 갈 수밖에 없습니다. 비교 원리가 있으므로 뚜껑이 할 일은 두 가지입니다. $-\operatorname{lap} w$가 오른쪽보다 작지 않아야 하고, 영역에서 $0$ 이상이어야 합니다.

바깥에 공이 붙어 있으면 뚜껑을 식으로 적을 수 있습니다. 공의 표면에서 $0$이고 공에서 멀어질수록 커지는 함수를 공의 중심에서 잰 거리로 만듭니다. 영역은 공의 바깥에 있으니 거기서 $0$ 이상이고, 공에 닿는 점 $p$에서는 $0$입니다.

## 증명

:::idea
장벽함수의 라플라시안은 방사형 함수의 공식으로 바로 계산됩니다. 그다음에 약한 해의 비교 원리를 $u$와 $J_\Omega w$에 씁니다. $0$이 아닌 경계값은 $g$를 빼서 $0$인 경우로 옮깁니다.
:::

:::hint
비교 원리의 (2)를 쓰려면 $(u - J_\Omega w)^+ \in \mathbf{H}^1_0(\Omega)$이어야 합니다. $w \ge 0$이라는 것에서 이것을 얻을 수 있을까요? 비교 원리의 (1)의 둘째 문장을 보세요.
:::

:::proof
**1의 증명.** $B(z, R)$는 $\Omega$와 만나지 않는 열린집합이므로 $\overline{\Omega}$와도 만나지 않는다. 그러므로 $\overline{\Omega}$의 모든 점 $x$에서 $R \le \lVert x - z \rVert \le D$이고 $z \notin \overline{\Omega}$이다. $w$는 $\mathbb{R}^n - \{z\}$에서 매끄럽고 $w(p) = 0$이며 $\overline{\Omega}$에서 $w \ge 0$이다. $\varrho = \lVert x - z \rVert \ge R$이라 하면 [[mean-value-theorem|평균값 정리]]에 의해
$$
\begin{aligned}
\frac{1}{R^n} - \frac{1}{\varrho^n} &\le \frac{n}{R^{n+1}}(\varrho - R) \\
&\le \frac{n}{R^{n+1}}\lVert x - p \rVert
\end{aligned}
$$
이다. 마지막 부등식은 삼각부등식 $\varrho \le \lVert x - p \rVert + R$이다. 양변에 $M_0D^{n+2}/(2n)$을 곱하면 위쪽 부등식을 얻는다.

[[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)를 $\varphi(\varrho) = \varrho^{-n}$에 쓰고 $z$만큼 평행이동하면, $x \ne z$에서 $\lVert x - z \rVert^{-n}$의 라플라시안은
$$
\begin{aligned}
&n(n + 1)\varrho^{-n-2} - (n - 1)n\varrho^{-n-2} \\
&\quad = 2n\varrho^{-n-2}
\end{aligned}
$$
이다. 따라서 $\Omega$에서 $-\operatorname{lap} w = M_0D^{n+2}\varrho^{-n-2} \ge M_0$이다.

**2의 증명.** $w$와 그 모든 편도함수는 콤팩트 집합 $\overline{\Omega}$에서 유계이므로 $J_\Omega w \in \mathbf{H}^1(\Omega)$이고([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)), [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (2)에 의해 $J_\Omega w$는 오른쪽이 $f_2 = J_\Omega(-\operatorname{lap} w)$인 푸아송 방정식을 약한 꼴로 만족한다. (1)과 $|f| \le M_0$에 의해 $f \le J_\Omega M_0 \le f_2$이다. $J_\Omega w \ge 0$이고 $(J_\Omega w - u) - J_\Omega w = -u \in \mathbf{H}^1_0(\Omega)$이므로, 약한 해의 비교 원리의 (1)에 의해
$$
(u - J_\Omega w)^+ = (J_\Omega w - u)^- \in \mathbf{H}^1_0(\Omega)
$$
이다. 같은 항목의 (2)에 의해 $u \le J_\Omega w$이다. $-u$는 오른쪽이 $-f$인 디리클레 문제의 약한 해이고 $|-f| \le M_0$이므로 $-u \le J_\Omega w$이다.

**3의 증명.** (i) (2)에 의해 $J_\Omega(w - U) \ge 0$이고 $J_\Omega(w + U) \ge 0$이다. $w$와 $U$는 $\Omega$에서 연속이므로 [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 (4)의 (iii)에 의해 $\Omega$의 모든 점에서 $|U| \le w$이다. (1)의 부등식에 의해 $x \to p$일 때 $w(x) \to 0$이다.

(ii) $g$의 이계까지의 편도함수는 $\overline{\Omega}$에서 유계이다. $v = u - J_\Omega g$로 두면 $v \in \mathbf{H}^1_0(\Omega)$이고, 고전적 해와 약한 해의 (2)에 의해 $J_\Omega g$는 오른쪽이 $J_\Omega(-\operatorname{lap} g)$인 방정식을 약한 꼴로 만족하므로 $v$는 오른쪽이 $f + J_\Omega(\operatorname{lap} g)$인 디리클레 문제의 약한 해이다. $\overline{\Omega}$에서 $|\operatorname{lap} g| \le M'$이면 이 오른쪽의 절댓값은 $M_0 = M + M'$ 이하이다. $v$는 연속함수 $U - g$가 주므로, 이 $M_0$으로 정한 $w$에 (i)을 쓰면 $U(x) - g(x) \to 0$이다. $g$는 $p$에서 연속이므로 $U(x) \to g(p)$이다.
:::

## 예시와 반례

:::example[원판에서 견주어 보기]
$n = 2$, $\Omega = B(0, 1)$, $f = J_\Omega1$이면 약한 해는 $U(x) = \frac{1}{4}(1 - \lVert x \rVert^2)$이 줍니다. $\lVert p \rVert = 1$인 점 $p$에서는 $z = 2p$, $R = 1$로 바깥 공 조건이 성립하고 $D = 3$으로 잡을 수 있습니다. $M_0 = 1$이면
$$
w(x) = \frac{81}{4}\Bigl(1 - \frac{1}{\lVert x - 2p \rVert^2}\Bigr)
$$
입니다. 중심 $0$에서 $U = \frac{1}{4}$이고 $w = \frac{243}{16}$이므로 어림은 아주 거칩니다. 그래도 $p$에서 $0$으로 간다는 것을 보이기에는 충분합니다. 반지름 쪽으로 $x = tp$($0 < t < 1$)에서 $w$는 $\frac{81}{2}(1 - t)$ 이하입니다.
:::

:::counterexample[바깥 공이 없는 점에서는 0 으로 가지 않을 수 있다]
$n = 2$이고 $\Omega = B(0, 1) - \{0\}$이라 합니다. $0$은 $\Omega$의 경계점이지만, 양의 반지름인 공의 표면에 $0$이 있으면 그 공 안에는 $\Omega$의 점이 있으므로 바깥 공 조건이 성립하지 않습니다. $f = J_\Omega1$일 때의 약한 해를 봅시다. 원판 $B(0, 1)$의 약한 해는 $U(x) = \frac{1}{4}(1 - \lVert x \rVert^2)$이 주고, [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (2)에 의해 그 원소를 $\Omega$로 제한한 것은 $\mathbf{H}^1_0(\Omega)$의 원소입니다. 그러므로 $\Omega$의 약한 해도 $U$를 제한한 함수가 줍니다. $x \to 0$일 때 $U(x)$는 $0$이 아니라 $\frac{1}{4}$로 갑니다.
:::

## 확인 질문

:::check[바깥 공 조건을 만족하지 않는 점에서는 늘 경계값에 다가가지 않는가?]
이 정리는 그런 말을 하지 않습니다. 바깥 공 조건은 충분조건일 뿐입니다. 한 변수에서 $\Omega = (0, 1) \cup (1, 2)$이면 $1$에서는 바깥 공 조건이 성립하지 않습니다. 그래도 약한 해는 두 구간에서 따로 푼 것이고, 구간의 해는 끝점에서 $0$으로 갑니다.
:::

:::check[(2)에서 $w$가 경계의 다른 점에서 0 이 아니어도 되는 까닭은?]
비교에 필요한 것은 경계에서 $u$가 $w$보다 크지 않다는 것뿐입니다. $u$는 경계에서 $0$이고 $w$는 $0$ 이상이므로 충분합니다. $0$으로 내려와야 하는 곳은 지금 보고 있는 점 $p$ 하나입니다. 다른 경계점에서는 그 점의 바깥 공으로 다른 장벽함수를 만듭니다.
:::
