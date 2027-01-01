---
title: 상대속도
title_en: Relative Velocity
aliases: [상대속도, 상대속력, relative velocity, relative speed]
kind: definition
field: relativity
msc: ["83A05", "15A63"]
level: undergrad
summary: 한 관찰자가 잰 다른 관찰자의 속도를 두 4-속도의 식으로 정한다. 상대속도는 재는 쪽의 공간에 놓인 벡터이고 길이는 1보다 작다. 두 관찰자가 서로 잰 속도는 길이가 같지만 서로 다른 공간의 벡터이며, 한쪽을 다른 쪽으로 보내는 부스트가 하나를 나머지의 반대 방향 벡터로 보낸다.
requires: [minkowski-form, subspaces-of-minkowski-space, inertial-observer, lorentz-boost, orthochronous-lorentz-group, reversed-cauchy-schwarz-inequality]
sources:
  - ref: giulini-algebraic-geometric-structures-sr
    loc: "4.5절, 식 (79b)와 그 다음 문단, p.25"
    checked: original
    note: "출처의 (79b)는 셋째 좌표계에 대한 두 속도로 상대속도의 크기를 적은 식이고, 출처는 그것이 두 속도를 바꾸어도 같다는 것을 좌표계 사이의 속도의 상호성이라 부른다. 이 항목의 (6)과 (1)이 이것이다. 출처의 식은 공간이 3차원일 때 외적으로 적혀 있다. 상대속도를 두 4-속도의 식으로 적는 것은 이 항목에서 고른 방법이고, (5)의 (ii)는 성분으로 직접 계산한다."
  - ref: zakamska-special-relativity
    loc: "Problem 6.4, p.55–56"
    checked: original
    note: "출처의 문제는 수직으로 움직이는 두 대상의 상대 로런츠 인자를 구한다. 이 항목의 (6)의 첫 식에서 두 속도의 내적이 0 인 경우이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 $\eta$와 $q$, 표준기저의 $e_0$은 [[minkowski-form|민코프스키 공간]]의 것이며, $u^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 것이다. 4-속도, 관찰자, 세계선, 시간 차, 공간 부분은 [[inertial-observer|관성 관찰자와 4-속도]]의 것이고, 부스트 $L_u$와 로런츠 인자는 [[lorentz-boost|로런츠 부스트]], $\operatorname{O}^{+}(1, n)$과 $\operatorname{SO}^{+}(1, n)$은 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 것이다.

$u$, $u'$이 4-속도이고 $\gamma = -\eta(u, u')$이라 하자. [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]]의 (5)에 의해 $\gamma \ge 1$이다.
$$
v_u(u') = \frac{1}{\gamma}u' - u
$$
를 $u$가 재는 $u'$의 **상대속도**(relative velocity)라 하고, $\sqrt{q(v_u(u'))}$을 $u$와 $u'$의 **상대속력**(relative speed)이라 한다. 아래 (1)에 의해 근호 안은 $0$ 이상이다.

1. (크기) $v_u(u') \in u^{\perp}$이고
   $$
   q\bigl(v_u(u')\bigr) = 1 - \frac{1}{\gamma^2}
   $$
   이다. 따라서 상대속력 $v$는 $0 \le v < 1$이고 $u$와 $u'$을 바꾸어도 같으며, $\gamma = 1/\sqrt{1 - v^2}$이다. $v = 0$인 것은 정확히 $u = u'$일 때이다.
2. (속도라는 뜻) $(p, u)$와 $(p', u')$이 관찰자이고 $z$, $z'$이 둘째 세계선의 점이며, $(p, u)$가 재는 $z$에서 $z'$까지의 시간 차가 $T$이면, 공간 부분의 차는
   $$
   r_{p,u}(z') - r_{p,u}(z) = T\,v_u(u')
   $$
   이다.
3. (4-속도와의 대응) $u$를 고정하자. $u'$에 $v_u(u')$을 대응시키는 것은 4-속도 전체에서 $\{a \in u^{\perp} : q(a) < 1\}$로 가는 전단사이고, $a$에 대응하는 4-속도는 $(1 - q(a))^{-1/2}(u + a)$이다. $\lVert \mathbf{v} \rVert < 1$인 $\mathbf{v} \in \mathbb{R}^n$의 로런츠 인자를 $\gamma$라 하면 $v_{e_0}(\gamma(1, \mathbf{v})) = (0, \mathbf{v})$이다.
4. (로런츠 변환) $\Lambda \in \operatorname{O}^{+}(1, n)$이면 $v_{\Lambda u}(\Lambda u') = \Lambda v_u(u')$이다. 따라서 상대속력은 이런 변환으로 바뀌지 않는다.
5. (서로 잰 속도)
   - (i)
     $$
     \begin{aligned}
     &v_u(u') + v_{u'}(u) \\
     &\quad = -\Bigl(1 - \frac{1}{\gamma}\Bigr)(u + u')
     \end{aligned}
     $$
     이다. 따라서 $v_{u'}(u) = -v_u(u')$인 것은 정확히 $u = u'$일 때이다.
   - (ii) $\Lambda u = u'$이고, $u$와 $u'$에 모두 직교하는 모든 $y$에서 $\Lambda y = y$이며
     $$
     \Lambda v_u(u') = -v_{u'}(u)
     $$
     인 $\Lambda \in \operatorname{SO}^{+}(1, n)$이 있다. $u = e_0$이면 $\Lambda = L_{u'}$이 그러하다.
6. (두 속도로 쓴 식) $\mathbf{v}, \mathbf{w} \in \mathbb{R}^n$의 노름이 $1$보다 작고 $u$, $u'$이 표준 관찰자에게 속도 $\mathbf{v}$, $\mathbf{w}$인 4-속도, 곧 $u = \gamma_{\mathbf{v}}(1, \mathbf{v})$, $u' = \gamma_{\mathbf{w}}(1, \mathbf{w})$라 하자. $\gamma_{\mathbf{v}}$, $\gamma_{\mathbf{w}}$는 로런츠 인자이다. 그러면
   $$
   \gamma = \gamma_{\mathbf{v}}\gamma_{\mathbf{w}}\bigl(1 - \langle \mathbf{v}, \mathbf{w} \rangle\bigr)
   $$
   이고 상대속력 $v$는
   $$
   1 - v^2 = \frac{(1 - \lVert \mathbf{v} \rVert^2)(1 - \lVert \mathbf{w} \rVert^2)}{(1 - \langle \mathbf{v}, \mathbf{w} \rangle)^2}
   $$
   을 만족한다.
:::

:::english
Let $n$ be a natural number, and let $\eta$, $q$, $e_0$ and $u^{\perp}$ be those of Minkowski space $\mathbb{R}^{1+n}$. Four-velocities, observers, world lines, time differences and spatial parts are as in the definition of inertial observers. $L_u$ is the boost of $u$, Lorentz factors are as in the definition of boosts, and $\operatorname{O}^{+}(1, n)$ and $\operatorname{SO}^{+}(1, n)$ are the orthochronous and the restricted Lorentz groups.

Let $u$, $u'$ be four-velocities and $\gamma = -\eta(u, u')$. By the reversed Cauchy–Schwarz inequality $\gamma \ge 1$. The vector
$$
v_u(u') = \frac{1}{\gamma}u' - u
$$
is called the **relative velocity** of $u'$ measured by $u$, and $\sqrt{q(v_u(u'))}$ is called the **relative speed** of $u$ and $u'$. By (1) below the number under the root is nonnegative.

1. (Size) $v_u(u') \in u^{\perp}$ and
   $$
   q\bigl(v_u(u')\bigr) = 1 - \frac{1}{\gamma^2} .
   $$
   Hence the relative speed $v$ satisfies $0 \le v < 1$, it does not change when $u$ and $u'$ are interchanged, and $\gamma = 1/\sqrt{1 - v^2}$. We have $v = 0$ if and only if $u = u'$.
2. (Meaning as a velocity) Let $(p, u)$ and $(p', u')$ be observers and let $z$, $z'$ be points of the second world line. If the time difference from $z$ to $z'$ measured by $(p, u)$ is $T$, then the difference of the spatial parts is
   $$
   r_{p,u}(z') - r_{p,u}(z) = T\,v_u(u') .
   $$
3. (Correspondence with four-velocities) Fix $u$. Assigning $v_u(u')$ to $u'$ is a bijection from the set of all four-velocities to $\{a \in u^{\perp} : q(a) < 1\}$, and the four-velocity corresponding to $a$ is $(1 - q(a))^{-1/2}(u + a)$. If $\gamma$ is the Lorentz factor of $\mathbf{v} \in \mathbb{R}^n$ with $\lVert \mathbf{v} \rVert < 1$, then $v_{e_0}(\gamma(1, \mathbf{v})) = (0, \mathbf{v})$.
4. (Lorentz transformations) If $\Lambda \in \operatorname{O}^{+}(1, n)$, then $v_{\Lambda u}(\Lambda u') = \Lambda v_u(u')$. Hence the relative speed is not changed by these transformations.
5. (Velocities measured by each other)
   - (i)
     $$
     \begin{aligned}
     &v_u(u') + v_{u'}(u) \\
     &\quad = -\Bigl(1 - \frac{1}{\gamma}\Bigr)(u + u') .
     \end{aligned}
     $$
     Hence $v_{u'}(u) = -v_u(u')$ if and only if $u = u'$.
   - (ii) There is a $\Lambda \in \operatorname{SO}^{+}(1, n)$ with $\Lambda u = u'$, with $\Lambda y = y$ for every $y$ orthogonal to both $u$ and $u'$, and with
     $$
     \Lambda v_u(u') = -v_{u'}(u) .
     $$
     If $u = e_0$, then $\Lambda = L_{u'}$ has these properties.
6. (Formula in terms of two velocities) Let $\mathbf{v}, \mathbf{w} \in \mathbb{R}^n$ have norm less than $1$, and let $u = \gamma_{\mathbf{v}}(1, \mathbf{v})$ and $u' = \gamma_{\mathbf{w}}(1, \mathbf{w})$ be the four-velocities with velocities $\mathbf{v}$ and $\mathbf{w}$ for the standard observer, where $\gamma_{\mathbf{v}}$, $\gamma_{\mathbf{w}}$ are the Lorentz factors. Then
   $$
   \gamma = \gamma_{\mathbf{v}}\gamma_{\mathbf{w}}\bigl(1 - \langle \mathbf{v}, \mathbf{w} \rangle\bigr)
   $$
   and the relative speed $v$ satisfies
   $$
   1 - v^2 = \frac{(1 - \lVert \mathbf{v} \rVert^2)(1 - \lVert \mathbf{w} \rVert^2)}{(1 - \langle \mathbf{v}, \mathbf{w} \rangle)^2} .
   $$
:::

## 직관

속도는 시간이 $1$만큼 흐르는 동안 자리가 얼마나 바뀌는가입니다. $u$가 $u'$을 본다면 시간도 자리도 $u$의 것으로 재야 합니다. 벡터 $u'$을 $u$의 시간과 공간으로 나누면 시간은 $\gamma$이고 공간 부분은 $u' - \gamma u$입니다. 뒤의 것을 앞의 것으로 나누면 $u'/\gamma - u$가 됩니다.

두 사람이 마주 보며 재면 크기가 같습니다. 그러나 뉴턴의 역학에서처럼 "하나는 다른 하나의 반대 방향"이라고 그대로 말할 수는 없습니다. $u$가 잰 속도는 $u$의 공간 $u^{\perp}$에 있고 $u'$이 잰 속도는 $u'$의 공간에 있어서, 한 사람의 공간을 다른 사람의 공간으로 옮겨 놓고 견주어야 합니다. 그 옮기는 일을 (5)의 부스트가 합니다.

## 성질의 증명

:::proof
"관찰자의 ($k$)"는 [[inertial-observer|관성 관찰자와 4-속도]], "부스트의 ($k$)"는 [[lorentz-boost|로런츠 부스트]]의 번호이다.

**(1)의 증명.** $\eta(v_u(u'), u) = \frac{1}{\gamma}(-\gamma) + 1 = 0$이다. 또
$$
\begin{aligned}
q\bigl(v_u(u')\bigr) &= \frac{q(u')}{\gamma^2} - \frac{2}{\gamma}\eta(u', u) + q(u) \\
&= -\frac{1}{\gamma^2} + 2 - 1
\end{aligned}
$$
이다. $\gamma$는 $u$, $u'$에 대해 대칭이고, $\gamma \ge 1$이므로 $0 \le 1 - \gamma^{-2} < 1$이다. $v = 0$은 $\gamma = 1$, 곧 $u = u'$과 같다.

**(2)의 증명.** $z' - z = \sigma u'$으로 쓰면 시간 차는 $T = -\eta(\sigma u', u) = \sigma\gamma$이고, 관찰자의 (1)의 (iii)에 의해 공간 부분의 차는 $\sigma u' - Tu = T(u'/\gamma - u)$이다.

**(3)의 증명.** $a = v_u(u')$이면 $u' = \gamma(u + a)$이고 (1)에 의해 $\gamma = (1 - q(a))^{-1/2}$이므로 $u'$은 $a$로 정해진다. 거꾸로 $a \in u^{\perp}$이고 $q(a) < 1$이라 하자. 관찰자의 (1)의 (ii)에 의해 $q(a) \ge 0$이다. $c = (1 - q(a))^{-1/2}$, $u' = c(u + a)$로 두면 $q(u') = c^2(-1 + q(a)) = -1$이고 $\eta(u', u) = -c < 0$이므로, 역 코시–슈바르츠 부등식의 (1)의 (ii)에 의해 $u'$은 미래 벡터이다. 따라서 $u'$은 4-속도이고 $-\eta(u, u') = c$이므로 $v_u(u') = (u + a) - u = a$이다. $u = e_0$, $a = (0, \mathbf{v})$이면 마지막 문장이다.

**(4)의 증명.** $\Lambda$는 $\eta$를 보존하므로 $\gamma$가 같고, [[inertial-observer|관성 관찰자와 4-속도]]의 (6)에 의해 $\Lambda u$, $\Lambda u'$은 4-속도이다. $\Lambda$는 선형이므로 정의의 식이 그대로 옮겨진다. $q(\Lambda a) = q(a)$이므로 상대속력도 같다.

**(5)의 증명.** (i)의 식은 두 정의를 더한 것이다. $u + u'$은 시간 성분이 양수이므로 $0$이 아니고, 합이 $0$인 것은 $\gamma = 1$과 같다.

(ii)를 먼저 $u = e_0$, $u' = \gamma(1, \mathbf{v})$일 때 보인다. $L_{u'} \in \operatorname{SO}^{+}(1, n)$이고 $L_{u'}e_0 = u'$이다. $y$가 $e_0$과 $u'$에 직교하면 $y = (0, \mathbf{y})$이고 $\langle \mathbf{v}, \mathbf{y} \rangle = 0$이므로 부스트의 정의에서 $L_{u'}y = y$이다. $v_{e_0}(u') = (0, \mathbf{v})$이고, $s = \lVert \mathbf{v} \rVert^2$으로 쓰면 $\gamma^2 s = \gamma^2 - 1$이므로 $L_{u'}(0, \mathbf{v})$의 시간 성분은 $\gamma s = \gamma - \frac{1}{\gamma}$, 공간 성분은
$$
\begin{aligned}
\mathbf{v} + \frac{\gamma s}{1 + \gamma}\gamma\mathbf{v} &= \Bigl(1 + \frac{\gamma^2 - 1}{1 + \gamma}\Bigr)\mathbf{v} \\
&= \gamma\mathbf{v}
\end{aligned}
$$
이다. 이것은 $u' - \frac{1}{\gamma}e_0 = -v_{u'}(e_0)$이다.

일반의 $u$, $u'$에서는 $u'' = L_u^{-1}u'$으로 두고 $\Lambda = L_u L_{u''} L_u^{-1}$으로 둔다. $\Lambda u = L_u L_{u''}e_0 = L_u u'' = u'$이다. $y$가 $u$, $u'$에 직교하면 $L_u^{-1}y$는 $e_0$, $u''$에 직교하므로 $L_{u''}$이 그것을 고정하고 $\Lambda y = y$이다. (4)와 앞의 경우에 의해
$$
\begin{aligned}
\Lambda v_u(u') &= L_u L_{u''} v_{e_0}(u'') \\
&= -L_u v_{u''}(e_0) \\
&= -v_{u'}(u)
\end{aligned}
$$
이다.

**(6)의 증명.** $-\eta(u, u') = \gamma_{\mathbf{v}}\gamma_{\mathbf{w}}(1 - \langle \mathbf{v}, \mathbf{w} \rangle)$이다. (1)에 의해 $1 - v^2 = \gamma^{-2}$이므로 로런츠 인자의 정의를 넣으면 둘째 식이 나온다.
:::

## 예시와 반례

:::example[마주 보고 달리는 두 관찰자]
$n = 1$이고 표준 관찰자에게 속도가 $\frac{1}{2}$과 $-\frac{1}{2}$인 두 관찰자를 봅시다. (6)에 의해 $1 - v^2 = \frac{(3/4)^2}{(5/4)^2} = \frac{9}{25}$이므로 상대속력은 $\frac{4}{5}$입니다. 표준 관찰자가 보기에 둘 사이의 간격은 시간 $1$마다 $1$씩 줄어들지만, 이 수는 어느 한 관찰자가 잰 상대의 속력이 아닙니다.
:::

:::example[서로 잰 속도를 벡터로 견주기]
$n = 1$, $u = e_0$, $u' = (\frac{5}{4}, \frac{3}{4})$이면 $\gamma = \frac{5}{4}$입니다. $v_u(u') = \frac{4}{5}u' - u = (0, \frac{3}{5})$이고 $v_{u'}(u) = \frac{4}{5}u - u' = (-\frac{9}{20}, -\frac{3}{4})$입니다. 둘째 벡터의 $q$의 값은 $\frac{9}{16} - \frac{81}{400} = \frac{9}{25}$로 첫째와 같습니다. 부스트 $L_{u'}$은 $(0, \frac{3}{5})$을 $(\frac{9}{20}, \frac{3}{4})$으로 보냅니다.
:::

:::counterexample[공간 성분을 빼는 것은 상대속도가 아니다]
$n = 2$에서 표준 관찰자에게 속도가 $\mathbf{v} = (\frac{3}{5}, 0)$과 $\mathbf{w} = (0, \frac{3}{5})$인 두 관찰자를 봅시다. $\lVert \mathbf{w} - \mathbf{v} \rVert^2 = \frac{18}{25}$입니다. 상대속력은 $1 - v^2 = (\frac{16}{25})^2$에서 $v^2 = \frac{369}{625}$이고, 이것은 $\frac{18}{25} = \frac{450}{625}$보다 작습니다. 속도의 차의 크기는 $1$을 넘을 수도 있지만 상대속력은 그럴 수 없습니다.
:::

## 확인 질문

:::check[$u$가 재는 $u'$과 $u''$의 상대속도가 같으면 $u' = u''$인가?]
그렇습니다. (3)에 의해 $u'$에 $v_u(u')$을 대응시키는 것은 단사입니다. 그러나 상대속력만 같으면 방향이 다를 수 있으므로 $u' = u''$이라고 할 수 없습니다.
:::

:::check[세 관찰자가 있을 때 $v_u(u'')$은 $v_u(u') + v_{u'}(u'')$인가?]
두 항은 $u^{\perp}$과 $u'^{\perp}$이라는 서로 다른 공간의 벡터이므로, 더한 것이 $u$의 공간에 들어 있으리라는 보장부터 없습니다. 예를 들어 $u'' = u \ne u'$이면 왼쪽은 $0$이지만 오른쪽은 (5)의 (i)에 의해 $0$이 아닙니다.
:::
