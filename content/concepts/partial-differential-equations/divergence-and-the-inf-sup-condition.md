---
title: 발산의 전사성과 하한-상한 조건
title_en: Surjectivity of the Divergence and the Inf-Sup Condition
aliases: [하한-상한 조건, 인프-섭 조건, LBB 조건, 사슬 영역, inf-sup condition, Ladyzhenskaya–Babuška–Brezzi condition]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "76D07", "46E35"]
level: grad
summary: "별 모양인 조각을 이어 붙인 유계 영역에서, 평균이 0 인 모든 함수가 경계에서 0 인 벡터장의 발산이고 그 크기가 눌린다는 것을 증명한다. 압력의 크기를 속도로 재는 하한-상한 조건이 여기서 나온다. 경계가 매끄러운 연결 영역은 모두 이런 영역이다."
requires: [right-inverse-of-the-divergence, solenoidal-spaces, open-set-in-metric-space, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, sobolev-space-h1, sobolev-space-h1-zero, smooth-bump-functions, mollification-in-l2, attained-limits-in-closed-convex-sets, orthogonal-decomposition-of-a-hilbert-space, poincare-friedrichs-inequality, bounded-domain-with-smooth-boundary, connected-space, heine-borel-in-rn]
proof: full
sources:
  - ref: duran-bogovskii-right-inverse
    loc: "1절, 식 (1.1), (1.2) (p.1), Theorem 2.1 (p.7), 3절 첫머리의 직사각형의 예 (p.7)"
    checked: original
    note: "출처는 공에 대해 별 모양인 영역에서 (1.1), (1.2) 의 풀이를 준다. 확인 질문 '(3)의 상수 β 를 크게 잡을 수 없는 영역은 어떤 것인가?'의 가늘고 긴 영역은 출처의 직사각형의 예이다. 조각을 이어 붙이는 일, 경계가 매끄러운 연결 영역이 그런 조각으로 나뉜다는 것, (2)–(5)의 증명은 이 사이트에서 썼다."
  - ref: clason-finite-element-methods
    loc: "9.1절, 식 (9.2) (p.67)과 그 뒤의 글 (p.68)"
    checked: original
    note: "하한-상한 조건의 일반 꼴과 이름(LBB 조건)의 출처이다. 출처의 조건은 추상적인 쌍선형 형식에 대한 것이고, 이 항목의 (3)은 그것을 발산에 쓴 것이다."
  - ref: apel-kempf-linke-merdon-crouzeix-raviart
    loc: "2절, 식 (5) 뒤의 글 (p.6)"
    checked: original
    note: "출처는 스토크스 문제에서 속도의 발산과 압력의 쌍선형 형식에 대한 연속 하한-상한 조건을 적고 증명은 다른 문헌을 가리킨다. 이 항목의 (3)과 같은 조건이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \in \{2, 3\}$이다. $C_c^\infty(\Omega)$와 $\lVert \cdot \rVert_\Omega$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], 벡터장의 원소의 $\operatorname{div} v$와 $\lVert \mathsf{D}v \rVert$는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]], "공에 대해 별 모양"은 [[right-inverse-of-the-divergence|발산의 오른쪽 역]]의 것이다. 매끄러운 벡터장 $u$에 대하여 $\lVert Du \rVert_\Omega^2 = \sum_{i,j}\int_\Omega(\partial_ju_i)^2$으로 쓴다.

**사슬 영역.** $\Omega \subset \mathbb{R}^n$에 대하여 자연수 $m$과 [[open-set-in-metric-space|열린집합]] $\Omega_1, \dots, \Omega_m$이 있어
- 저마다 유계이고 어떤 공에 대해 별 모양이며, $\Omega = \Omega_1 \cup \dots \cup \Omega_m$이고,
- $2 \le i \le m$이면 $(\Omega_1 \cup \dots \cup \Omega_{i-1}) \cap \Omega_i \ne \emptyset$

일 때 $\Omega$를 이 강의에서 **사슬 영역**이라 부른다. $m = 1$이면 공에 대해 별 모양인 유계 열린집합이다. 이 이름은 이 강의에서만 쓰고, 다른 강의의 사슬과 관계가 없다.

**평균이 0 인 원소.** $\mathbf{L}^2_0(\Omega) = \{q \in \mathbf{L}^2(\Omega) : \langle q, J_\Omega1 \rangle = 0\}$으로 둔다.

(1)–(4)에서 $\Omega$는 사슬 영역이다. $\Omega$만으로 정해지는 실수 $C > 0$이 있어 다음이 성립한다.

1. (매끄러운 자료) $g \in C_c^\infty(\Omega)$이고 $\int_\Omega g = 0$이면, $\operatorname{div} u = g$이고 $\lVert Du \rVert_\Omega \le C\lVert g \rVert_\Omega$인 $u \in C_c^\infty(\Omega)^n$이 있다.
2. (전사성) $\{\operatorname{div} v : v \in \mathbf{H}^1_0(\Omega)^n\} = \mathbf{L}^2_0(\Omega)$이다. 또 모든 $q \in \mathbf{L}^2_0(\Omega)$에서
   $$
   \begin{gathered}
   \operatorname{div}\mathsf{S}q = q, \\
   \lVert \mathsf{D}\mathsf{S}q \rVert \le C\lVert q \rVert
   \end{gathered}
   $$
   인 선형사상 $\mathsf{S} : \mathbf{L}^2_0(\Omega) \to \mathbf{H}^1_0(\Omega)^n$이 있다.
3. (**하한-상한 조건**) $\beta = 1/C$로 두면 모든 $q \in \mathbf{L}^2_0(\Omega)$에서
   $$
   \beta\lVert q \rVert \le \sup_{v \ne 0}\frac{\langle q, \operatorname{div} v \rangle}{\lVert \mathsf{D}v \rVert} \le \lVert q \rVert
   $$
   이다. 상한은 $\mathbf{H}^1_0(\Omega)^n$의 $0$이 아닌 $v$에 걸친 것이다.
4. (푸앵카레–비르팅거) $\Omega$만으로 정해지는 실수 $C'$이 있어, 모든 $q \in \mathbf{H}^1(\Omega)$와 $\overline{q} = \langle q, J_\Omega1 \rangle / \lVert J_\Omega1 \rVert^2$에서
   $$
   \lVert q - \overline{q}\,J_\Omega1 \rVert \le C'\lVert \mathsf{D}q \rVert
   $$
   이다. 특히 $\mathsf{D}q = 0$이면 $q$는 상수함수가 주는 원소이다.
5. (사슬 영역인 것) 공집합이 아닌 유계 볼록 열린집합은 사슬 영역이다. [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이 [[connected-space|연결]]이면 사슬 영역이다.
6. (끊긴 영역에서는 실패한다) $\Omega$가 서로소이고 공집합이 아닌 두 유계 열린집합 $U$, $W$의 합집합이면 $\{\operatorname{div} v : v \in \mathbf{H}^1_0(\Omega)^n\} \ne \mathbf{L}^2_0(\Omega)$이다.

이 강의에서는 바깥쪽 단위법벡터를 $\hat{n}$으로 쓴다. 이 사이트의 다른 강의에서 법벡터를 나타내는 글자 $\nu$는 이 강의에서 동점성계수이다.
:::

:::english
Let $n \in \{2, 3\}$. An open set $\Omega \subset \mathbb{R}^n$ is called a chain domain in this course if $\Omega = \Omega_1 \cup \dots \cup \Omega_m$, where each $\Omega_i$ is a bounded open set that is star-shaped with respect to some ball and $(\Omega_1 \cup \dots \cup \Omega_{i-1}) \cap \Omega_i \ne \emptyset$ for $2 \le i \le m$. Let $\mathbf{L}^2_0(\Omega) = \{q \in \mathbf{L}^2(\Omega) : \langle q, J_\Omega1 \rangle = 0\}$.

In (1)–(4) $\Omega$ is a chain domain, and $C > 0$ depends only on $\Omega$.

1. (Smooth data) If $g \in C_c^\infty(\Omega)$ and $\int_\Omega g = 0$, there is $u \in C_c^\infty(\Omega)^n$ with $\operatorname{div} u = g$ and $\lVert Du \rVert_\Omega \le C\lVert g \rVert_\Omega$.
2. (Surjectivity) $\{\operatorname{div} v : v \in \mathbf{H}^1_0(\Omega)^n\} = \mathbf{L}^2_0(\Omega)$, and there is a linear map $\mathsf{S} : \mathbf{L}^2_0(\Omega) \to \mathbf{H}^1_0(\Omega)^n$ with $\operatorname{div}\mathsf{S}q = q$ and $\lVert \mathsf{D}\mathsf{S}q \rVert \le C\lVert q \rVert$ for all $q$.
3. (Inf-sup condition) With $\beta = 1/C$, for every $q \in \mathbf{L}^2_0(\Omega)$,
   $$
   \beta\lVert q \rVert \le \sup_{v \ne 0}\frac{\langle q, \operatorname{div} v \rangle}{\lVert \mathsf{D}v \rVert} \le \lVert q \rVert,
   $$
   the supremum being over nonzero $v \in \mathbf{H}^1_0(\Omega)^n$.
4. (Poincaré–Wirtinger) There is $C'$ depending only on $\Omega$ such that $\lVert q - \overline{q}\,J_\Omega1 \rVert \le C'\lVert \mathsf{D}q \rVert$ for all $q \in \mathbf{H}^1(\Omega)$, where $\overline{q} = \langle q, J_\Omega1 \rangle / \lVert J_\Omega1 \rVert^2$. In particular $q$ is given by a constant if $\mathsf{D}q = 0$.
5. (Chain domains) Every nonempty bounded convex open set is a chain domain. Every connected bounded open set with smooth boundary is a chain domain.
6. (Failure on disconnected sets) If $\Omega$ is the union of two disjoint nonempty bounded open sets, then $\{\operatorname{div} v : v \in \mathbf{H}^1_0(\Omega)^n\} \ne \mathbf{L}^2_0(\Omega)$.

In this course the outward unit normal is written $\hat{n}$, since $\nu$ is the kinematic viscosity.
:::

## 직관

압력은 속도의 발산을 $0$으로 묶어 두는 힘입니다. 그 힘의 크기를 어떻게 잴 수 있을까요? 벡터장 $v$로 유체를 조금 밀어 볼 때 압력이 하는 일이 $\langle q, \operatorname{div} v \rangle$입니다. (3)은 압력 $q$가 크면 그것을 크게 느끼는 $v$가 반드시 있다는 말입니다. 만일 어떤 $q$가 모든 $v$에 거의 아무 일도 하지 않는다면, 방정식만 보아서는 그 $q$가 있는지 없는지 알 수 없습니다. 수치 계산에서 압력이 바둑판처럼 떨리는 현상은 이 조건이 이산 공간에서 무너질 때 나타날 수 있습니다.

상수인 압력은 정말로 아무 일도 하지 않습니다. 벽에서 멈춘 $v$의 발산은 모두 더하면 $0$이기 때문입니다. 그래서 평균이 $0$인 것만 봅니다.

(1)의 증명은 모래를 옮기는 이야기로 읽을 수 있습니다. 별 모양인 조각 하나 안에서는 발산의 오른쪽 역의 방법으로 옮깁니다. 조각이 여럿이면 마지막 조각에 남는 양을 두 조각이 겹치는 곳에 모아 두고, 나머지를 앞의 조각들에 맡깁니다. 겹치는 곳이 없으면 넘겨줄 길이 없고, 그것이 (6)입니다. 조각이 이어지기만 하면 구멍이 있거나 별 모양이 아닌 영역도 괜찮습니다.

## 증명

:::idea
조각의 수에 대한 귀납법으로 (1)을 얻고, 조밀성과 최소 노름의 풀이로 (2)를 얻는다. (3)과 (4)는 (2)에서 얻은 벡터장을 시험원소로 넣으면 나온다. (5)에서는 경계의 점 가까이를 짧은 원기둥으로 잘라 내면 그 조각이 안쪽의 작은 공에 대해 별 모양이다.
:::

:::hint
$\Omega = \Omega_1 \cup \Omega_2$일 때 $g$를 두 조각의 함수의 합으로 나누고, 각각의 적분이 $0$이 되도록 겹치는 곳에서 같은 양을 더하고 빼 보세요.
:::

:::hint
(3)에서 $q$가 주어졌을 때 $\operatorname{div} v = q$인 $v$를 넣으면 분자는 무엇입니까?
:::

:::proof
**1의 증명.** $m$에 대한 귀납법을 쓴다. $m = 1$이면 발산의 오른쪽 역의 (1), (2), (3)에서 $u = Tg$로 둔다. $\Omega' = \Omega_1 \cup \dots \cup \Omega_{m-1}$에서 상수 $C_1$로 성립한다고 하고, $\Omega_m$에서의 상수를 $C_2$라 하자. $\Omega' \cap \Omega_m$은 공집합이 아닌 열린집합이므로 $\int\theta = 1$인 $\theta \in C_c^\infty(\Omega' \cap \Omega_m)$을 하나 정한다. $g$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이라 하자. [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (4)에 의해 값이 $[0, 1]$에 들고 $K$에서 $\chi_1 + \chi_2 = 1$이며, 각각 $\Omega'$과 $\Omega_m$에 포함되는 콤팩트 집합 밖에서 $0$인 매끄러운 $\chi_1$, $\chi_2$가 있다.
$$
\begin{gathered}
c = \int_\Omega\chi_2g, \\
g_1 = \chi_1g + c\theta, \quad g_2 = \chi_2g - c\theta
\end{gathered}
$$
로 두면 $g_1 \in C_c^\infty(\Omega')$, $g_2 \in C_c^\infty(\Omega_m)$이고 $g_1 + g_2 = g$이다. $\int g_2 = c - c = 0$이므로 $\int g_1 = \int g = 0$이다. 코시–슈바르츠 부등식에서 $|c| \le \lVert J_\Omega1 \rVert\lVert g \rVert_\Omega$이므로 $i = 1, 2$에서
$$
\lVert g_i \rVert_\Omega \le \bigl(1 + \lVert J_\Omega1 \rVert\lVert \theta \rVert_\Omega\bigr)\lVert g \rVert_\Omega
$$
이다. 귀납 가정과 $m = 1$인 경우에서 $\operatorname{div} u_i = g_i$인 $u_1$, $u_2$를 얻고 $u = u_1 + u_2$로 둔다. $\lVert Du \rVert_\Omega$는 $(C_1 + C_2)(1 + \lVert J_\Omega1 \rVert\lVert \theta \rVert_\Omega)\lVert g \rVert_\Omega$ 이하이고, 이 상수는 $g$에 따르지 않는다.

**2의 증명.** [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)에 의해 $X = \mathbf{H}^1_0(\Omega)^n$은 내적 $\langle \mathsf{D}v, \mathsf{D}w \rangle$로 힐베르트 공간이고, 발산이 없는 벡터장의 공간 항목의 (5)에 의해 $\operatorname{div} : X \to \mathbf{L}^2(\Omega)$는 $\lVert \operatorname{div} v \rVert \le \lVert \mathsf{D}v \rVert$인 선형사상이다. 공간 𝐇¹₀(Ω) 의 (5)에서 $\langle \operatorname{div} v, J_\Omega1 \rangle = 0$이므로 상은 $\mathbf{L}^2_0(\Omega)$에 포함된다.

$0 \ne q \in \mathbf{L}^2_0(\Omega)$라 하고 $\int_\Omega\theta_0 = 1$인 $\theta_0 \in C_c^\infty(\Omega)$를 잡는다. [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (5)에 의해 $\delta > 0$마다 $\lVert q - J_\Omega f \rVert < \delta$인 $f \in C_c^\infty(\Omega)$가 있다. $g = f - (\int_\Omega f)\theta_0$으로 두면 $\int_\Omega g = 0$이고, $|\int_\Omega f| = |\langle J_\Omega f - q, J_\Omega1 \rangle| \le \delta\lVert J_\Omega1 \rVert$이므로 $\lVert q - J_\Omega g \rVert \le \delta(1 + \lVert J_\Omega1 \rVert\lVert \theta_0 \rVert_\Omega)$이다. $\delta$를 작게 하고 (1)을 $g$에 쓰면, $\eta > 0$과 $\varepsilon > 0$마다
$$
\begin{gathered}
\lVert \mathsf{D}v \rVert \le C(1 + \eta)\lVert q \rVert, \\
\lVert \operatorname{div} v - q \rVert < \varepsilon
\end{gathered}
$$
인 $v \in X$가 있다. [[attained-limits-in-closed-convex-sets|닫힌 볼록집합에서 극한을 얻기]]의 (1)을 닫힌 볼록집합 $X$에 쓰면, $\eta$마다 $\operatorname{div} v = q$이고 $\lVert \mathsf{D}v \rVert \le C(1 + \eta)\lVert q \rVert$인 $v \in X$가 있다.

$N = \{v \in X : \operatorname{div} v = 0\}$은 $X$의 닫힌 부분공간이다. $\operatorname{div} v = q$인 $v$의 $N^\perp$ 성분은 $v$를 고르는 방법에 따르지 않는다. 그런 두 $v$의 차가 $N$에 들기 때문이다. 이 성분을 $\mathsf{S}q$로 둔다([[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (2)). $\operatorname{div}\mathsf{S}q = q$이고 $\mathsf{S}q$는 $N^\perp$에서 이 식을 만족하는 하나뿐인 원소이므로 $\mathsf{S}$는 선형이다. 모든 $\eta > 0$에서 $\lVert \mathsf{D}\mathsf{S}q \rVert \le \lVert \mathsf{D}v \rVert \le C(1 + \eta)\lVert q \rVert$이므로 $\lVert \mathsf{D}\mathsf{S}q \rVert \le C\lVert q \rVert$이다.

**3의 증명.** 오른쪽 부등식은 $\lVert \operatorname{div} v \rVert \le \lVert \mathsf{D}v \rVert$에서 나온다. $q = 0$이면 세 값이 모두 $0$이다. $q \ne 0$이면 $v = \mathsf{S}q \ne 0$이고
$$
\frac{\langle q, \operatorname{div} v \rangle}{\lVert \mathsf{D}v \rVert} = \frac{\lVert q \rVert^2}{\lVert \mathsf{D}\mathsf{S}q \rVert} \ge \frac{\lVert q \rVert}{C}
$$
이다.

**4의 증명.** $q_0 = q - \overline{q}\,J_\Omega1 \in \mathbf{L}^2_0(\Omega)$, $v = \mathsf{S}q_0$으로 두자. $\langle J_\Omega1, \operatorname{div} v \rangle = 0$이고 공간 𝐇¹₀(Ω) 의 (5)를 쓰면
$$
\begin{aligned}
\lVert q_0 \rVert^2 &= \langle q_0, \operatorname{div} v \rangle = \langle q, \operatorname{div} v \rangle \\
&= -\langle \mathsf{D}q, v \rangle \le \lVert \mathsf{D}q \rVert\,\lVert v \rVert
\end{aligned}
$$
이다. 푸앵카레–프리드릭스 부등식에서 얻는 상수 $c$로 $\lVert v \rVert \le c\lVert \mathsf{D}v \rVert \le cC\lVert q_0 \rVert$이므로 $C' = cC$로 성립한다.

**5의 증명.** 볼록한 열린집합은 그 안의 모든 공에 대해 별 모양이므로 $m = 1$로 사슬 영역이다.

$\Omega$가 연결이고 경계가 매끄럽다고 하자. $p \in \partial\Omega$에서의 바깥쪽 단위법벡터를 $\hat{n}$이라 하고, $p$를 품는 열린집합 $O$와 매끄러운 $g : O \to \mathbb{R}$를 $\Omega \cap O = \{g > 0\}$이고 $\operatorname{grad} g(p) \ne 0$이 되게 잡는다. $a = |\operatorname{grad} g(p)|$로 두면 경계가 매끄러운 유계 열린집합의 (2)의 (i)에 의해 $g(p) = 0$이고 $\operatorname{grad} g(p) = -a\hat{n}$이다. 점 $x$의 높이를 $h(x) = \langle x - p, \hat{n} \rangle$으로, $x'= x - p - h(x)\hat{n}$으로 쓰고
$$
\begin{aligned}
Z = \{&x \in \mathbb{R}^n : \\
&|x'| < r,\ |h(x)| < r\}
\end{aligned}
$$
로 둔다. $\operatorname{grad} g$가 연속이므로 $r > 0$을 작게 잡아 $Z \subseteq O$이고 $Z$의 모든 점에서 $|\operatorname{grad} g(x) - \operatorname{grad} g(p)| \le a/32$이게 한다. $Z$는 볼록하고 $p \in Z$이다.

*낮은 곳은 안쪽이다.* $x \in Z$이고 $h(x) \le -r/8$이면, 평균값 정리를 선분 $[p, x]$에 쓰고 $|x - p| < \sqrt{2}\,r$을 쓰면
$$
\begin{aligned}
g(x) &\ge -a\,h(x) - \frac{a}{32}|x - p| \\
&\ge \frac{ar}{8} - \frac{\sqrt{2}\,ar}{32} > 0
\end{aligned}
$$
이므로 $x \in \Omega$이다. 따라서 공 $B = B(p - \frac{r}{2}\hat{n}, \frac{r}{4})$는 높이가 $-r/4$보다 낮은 $Z$의 점으로 이루어지고 $\Omega \cap Z$에 포함된다.

*별 모양.* $y \in \Omega \cap Z$, $z \in B$, $0 \le t \le 1$이고 $x_s = (1 - s)y + sz$라 하자. $x_t \in Z$이다. $h(x_t) \le -r/8$이면 $x_t \in \Omega$이다. $h(x_t) > -r/8$이면 높이는 $s$의 일차함수이고 $h(z) < -r/4$이므로 $h$는 $s$에 대하여 감소하고 $h(y) \ge h(x_t) > -r/8$이다. 그러므로 $h(y) - h(z) > r/8$이다. 또 $|y' - z'| < 5r/4$이고 $|h(y) - h(z)| < 7r/4$이므로 $|z - y| < \frac{\sqrt{74}}{4}r < 3r$이다. 따라서 $0 \le s \le t$에서
$$
\begin{aligned}
&\frac{d}{ds}g(x_s) = \langle \operatorname{grad} g(x_s), z - y \rangle \\
&\ \ge a\bigl(h(y) - h(z)\bigr) - \frac{a}{32}|z - y| \\
&\ > \frac{ar}{8} - \frac{3ar}{32} > 0
\end{aligned}
$$
이고 $g(x_t) \ge g(y) > 0$이므로 $x_t \in \Omega$이다. 곧 $\Omega \cap Z$는 $B$에 대해 별 모양이다.

*유한 개로 줄이기.* $\mathcal{U}$를 열린집합 $G \subseteq \mathbb{R}^n$ 가운데 유계이고 $\Omega \cap G$가 어떤 공에 대해 별 모양인 것 전체의 집합이라 하자. $\Omega$에 포함되는 열린 공은 모두 $\mathcal{U}$에 들고, 앞에서 본 대로 $\partial\Omega$의 점마다 그것을 품는 $\mathcal{U}$의 원소가 있다. $\overline{\Omega}$는 [[heine-borel-in-rn|콤팩트]]이므로 유한 개의 $G_1, \dots, G_m \in \mathcal{U}$가 $\overline{\Omega}$를 덮는다. $\Omega_i = \Omega \cap G_i$는 공집합이 아니고 합집합은 $\Omega$이다. 차례를 정하자. 몇 개를 골랐을 때 고른 것의 합집합 $A$가 나머지의 합집합 $A'$과 만나지 않고 나머지가 남아 있다면, $A$와 $A'$은 $\Omega$를 공집합이 아닌 서로소인 두 열린집합으로 나누므로 $\Omega$가 연결이라는 데 어긋난다. 그러므로 늘 $A$와 만나는 것이 남아 있고, 그런 것 가운데 번호가 가장 작은 것을 다음으로 고르면 된다.

**6의 증명.** $q = \lVert J_U1 \rVert^{-2}J_\Omega1_U - \lVert J_W1 \rVert^{-2}J_\Omega1_W$로 두자. $1_U$는 $U$에서 $1$, $W$에서 $0$인 함수이고 $1_W$도 같다. $q \in \mathbf{L}^2_0(\Omega)$이고 $q \ne 0$이다. $\varphi \in C_c^\infty(\Omega)^n$이면 $\varphi$를 $U$와 $W$로 제한한 것도 $C_c^\infty(U)^n$과 $C_c^\infty(W)^n$의 원소이므로 $\int_U\operatorname{div}\varphi = \int_W\operatorname{div}\varphi = 0$이다. 극한을 잡으면 모든 $v \in \mathbf{H}^1_0(\Omega)^n$에서 $\langle q, \operatorname{div} v \rangle = 0$이다. $q = \operatorname{div} v$라면 $\lVert q \rVert^2 = 0$이 되어 모순이다.
:::

## 예시와 반례

:::example[ㄷ 자 모양의 영역]
평면에서 직사각형 셋
$$
\begin{gathered}
(0, 1) \times (0, 3), \quad (0, 3) \times (0, 1), \\
(2, 3) \times (0, 3)
\end{gathered}
$$
의 합집합은 사슬 영역입니다. 저마다 볼록하고, 이 순서로 놓으면 앞의 것과 만납니다. 그러나 이 영역은 어떤 점에 대해서도 별 모양이 아닙니다. 첫째 좌표가 $\frac32$ 이상인 점 $p$에서 왼쪽 팔의 끝 $(\varepsilon, 3 - \varepsilon)$으로 곧게 가면, $\varepsilon$이 작을 때 세로선 $x_1 = 1$을 높이 $1$보다 위에서 지납니다. $x_1$이 $1$보다 조금 큰 그 높이의 점은 영역 밖에 있습니다. 첫째 좌표가 $\frac32$보다 작은 점에서는 오른쪽 팔의 끝으로 가는 길이 막힙니다.
:::

:::example[고리 모양의 영역]
$\Omega = \{x \in \mathbb{R}^2 : 1 < |x| < 2\}$는 경계가 매끄러운 연결 영역이므로 (5)에 의해 사슬 영역입니다. 조각을 눈으로 볼 수도 있습니다. 단위벡터 $d$와 이루는 각이 $\pi/4$보다 작은 점들로 된 부채꼴 조각 $\Omega_d$를 봅시다. 공 $B = B(\frac{17}{10}d, \frac{1}{10})$의 점 $z$와, $d$와의 각이 $\pi/4$보다 작은 단위벡터 $e$에 대하여 $\langle z, e \rangle > \frac{17}{10\sqrt{2}} - \frac{1}{10} > 1$입니다. 그래서 $y = |y|e \in \Omega_d$에서 $z$로 가는 선분의 점 $x$는 $|x| \ge \langle x, e \rangle > 1$을 만족하고 구멍을 피합니다. $|x| < 2$이고 부채꼴의 각을 벗어나지 않는 것은 원판과 각이 $\pi/2$인 쐐기가 볼록하기 때문입니다. $d$를 $\pi/3$씩 돌린 조각 여섯이 차례로 겹치며 $\Omega$를 덮습니다.
:::

:::counterexample[벽으로 나뉜 두 방]
(6)에서 $U$와 $W$를 서로 떨어진 두 공이라 합시다. 한 방의 압력을 올리고 다른 방의 압력을 내려도 그 $q$는 어떤 $v \in \mathbf{H}^1_0(\Omega)^n$에도 일을 하지 않습니다. 두 방은 따로따로 압력의 기준을 정해야 하고, 평균 하나를 $0$으로 두는 것으로는 모자랍니다.
:::

:::counterexample[q 에 맞는 v 는 벽에서 0 이어야 뜻이 있다]
$v \in \mathbf{H}^1(\Omega)^n$까지 허락하면 평균이 $0$이 아닌 $q$도 발산이 됩니다. 예컨대 $v$가 $(x_1, 0)$이나 $(x_1, 0, 0)$이 주는 원소이면 $\operatorname{div} v = J_\Omega1$입니다. 벽에서 $0$이라는 조건이 평균 $0$이라는 조건을 강요합니다.
:::

## 확인 질문

:::check[(3)의 상수 β 를 크게 잡을 수 없는 영역은 어떤 것인가?]
가늘고 긴 영역입니다. 발산의 오른쪽 역 항목의 직사각형의 예에서 $a/\varepsilon$이 크면 $C$가 적어도 $a/\varepsilon$이어야 했습니다. (2)와 (3)은 같은 상수를 쓰므로, 그런 영역에서는 압력의 오차가 크게 불어날 수 있습니다.
:::

:::check[(1)에서 θ 를 g 와 관계없이 먼저 정하는 까닭은 무엇인가?]
상수가 $g$에 따르지 않게 하려는 것입니다. $\theta$의 크기가 $\lVert g_i \rVert_\Omega$의 어림에 들어가므로, $g$마다 $\theta$를 새로 고르면 그 크기가 끝없이 커질 수 있습니다. $\chi_1$, $\chi_2$는 $g$에 따라 달라도 값이 $[0, 1]$에 들므로 괜찮습니다.
:::
