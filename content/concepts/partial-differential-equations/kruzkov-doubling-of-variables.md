---
title: 크루시코프의 변수 겹치기
title_en: Kruzkov's Doubling of Variables
aliases: [변수 겹치기, doubling of variables, Kruzkov's lemma, 가토 부등식]
kind: lemma
field: partial-differential-equations
msc: ["35L65", "35L60", "35B30"]
level: grad
summary: 두 엔트로피 해의 차의 절댓값이 적분의 뜻으로 저절로 늘어나지 않는다는 부등식을 증명한다. 두 해를 서로 다른 점에서 적고 한쪽의 값을 다른 쪽의 상수로 쓴 뒤 두 점을 겹친다. 유량함수가 서로 다를 때의 오차항도 계산한다.
requires: [entropy-solution, integrable-functions-continuous-in-time, mollification-of-integrable-functions, mollification-in-l2, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, square-integrable-functions-on-an-open-set, continuous-on-compact-is-uniformly-continuous, nonuniqueness-of-weak-solutions]
proof: full
sources:
  - ref: hashash-l1-contraction
    loc: "Lemma 5.2 와 증명 (p.12–18)"
    checked: original
    note: "공간의 차원이 일반이고 유량함수가 위치에도 따르는 경우의 증명이다. 이 항목은 위치에 따르지 않는 일차원으로 줄였고, 거의 모든 점을 쓰는 극한을 평행이동한 함수의 적분의 어림으로 바꾸었다."
  - ref: eymard-gallouet-herbin-finite-volume-methods
    loc: "Theorem 29.1 의 증명의 Step 1 (인쇄 p.185–188)"
    checked: original
    note: "값이 보조 변수에도 따르는 해에서 같은 방법을 쓴다. 이 항목의 (1)은 보조 변수가 없는 경우에 해당한다. (3)의 오차항의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$T$는 양의 실수이거나 $\infty$이고 $G_T$, $E_T$는 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이다. 국소 립시츠, 엔트로피 해, 크루시코프 유량 $q_F$, $q_F^+$는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 것이고, 시험함수의 집합 $C_c^1(G_T)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이다. $F, G : \mathbb{R} \to \mathbb{R}$는 국소 립시츠이고, $u$와 $v$는 $E_T$에서 정의된 함수이며 그 값이 모두 닫힌구간 $[\alpha, \beta]$에 든다. 초깃값에는 조건이 없다.

1. (두 해의 차) $u$와 $v$가 모두 $F$의 엔트로피 해이면, $0 \le \psi$인 모든 $\psi \in C_c^1(G_T)$에서
   $$
   \begin{aligned}
   &\int_{G_T} \bigl(|u - v|\,\partial_2\psi \\
   &\qquad + q_F(u, v)\,\partial_1\psi\bigr) \ge 0
   \end{aligned}
   $$
   이다.
2. (한쪽의 차) (1)의 가정에서
   $$
   \begin{aligned}
   &\int_{G_T} \bigl((u - v)^+\,\partial_2\psi \\
   &\qquad + q_F^+(u, v)\,\partial_1\psi\bigr) \ge 0
   \end{aligned}
   $$
   이다.
3. (유량함수가 다를 때) $u$는 $F$의, $v$는 $G$의 엔트로피 해라 하고, $\ell$을 $[\alpha, \beta]$에서의 $F - G$의 립시츠 상수라 하자. 실수 $V \ge 0$이 있어 모든 $t \in (0, T)$, $h > 0$, $R > 0$에서
   $$
   \begin{aligned}
   &\int_{-R}^{R} |v(x + h, t) \\
   &\qquad - v(x, t)|\,dx \le Vh
   \end{aligned}
   $$
   라 하자. $0 \le \psi$인 모든 $\psi \in C_c^1(G_T)$에서
   $$
   \begin{aligned}
   &\int_{G_T} \bigl(|u - v|\,\partial_2\psi \\
   &\qquad + q_F(u, v)\,\partial_1\psi\bigr) \\
   &\quad \ge -\ell V \int_0^T \sup_{x \in \mathbb{R}} \psi(x, t)\,dt
   \end{aligned}
   $$
   이다. $|u - v|$와 $q_F(u, v)$를 $(u - v)^+$와 $q_F^+(u, v)$로 바꾸어도, $(v - u)^+$와 $q_F^+(v, u)$로 바꾸어도 같은 오른쪽으로 성립한다.
:::

:::english
$T$ is a positive real number or $\infty$, and $G_T$, $E_T$ are those of the item on bounded functions continuous in time. Locally Lipschitz functions, entropy solutions and the Kruzkov fluxes $q_F$, $q_F^+$ are those of the item on entropy pairs and entropy solutions, and the set $C_c^1(G_T)$ of test functions is that of the item on square-integrable functions on an open set. $F, G : \mathbb{R} \to \mathbb{R}$ are locally Lipschitz, and $u$ and $v$ are functions defined on $E_T$ all of whose values lie in a closed interval $[\alpha, \beta]$. No condition is put on the initial values.

1. (Difference of two solutions) If $u$ and $v$ are both entropy solutions for $F$, then, for every $\psi \in C_c^1(G_T)$ with $0 \le \psi$,
   $$
   \begin{aligned}
   &\int_{G_T} \bigl(|u - v|\,\partial_2\psi \\
   &\qquad + q_F(u, v)\,\partial_1\psi\bigr) \ge 0.
   \end{aligned}
   $$
2. (One-sided difference) Under the assumptions of (1),
   $$
   \begin{aligned}
   &\int_{G_T} \bigl((u - v)^+\,\partial_2\psi \\
   &\qquad + q_F^+(u, v)\,\partial_1\psi\bigr) \ge 0.
   \end{aligned}
   $$
3. (Different flux functions) Let $u$ be an entropy solution for $F$ and $v$ one for $G$, and let $\ell$ be a Lipschitz constant of $F - G$ on $[\alpha, \beta]$. Suppose there is a real number $V \ge 0$ such that, for all $t \in (0, T)$, $h > 0$ and $R > 0$,
   $$
   \begin{aligned}
   &\int_{-R}^{R} |v(x + h, t) \\
   &\qquad - v(x, t)|\,dx \le Vh.
   \end{aligned}
   $$
   Then, for every $\psi \in C_c^1(G_T)$ with $0 \le \psi$,
   $$
   \begin{aligned}
   &\int_{G_T} \bigl(|u - v|\,\partial_2\psi \\
   &\qquad + q_F(u, v)\,\partial_1\psi\bigr) \\
   &\quad \ge -\ell V \int_0^T \sup_{x \in \mathbb{R}} \psi(x, t)\,dt.
   \end{aligned}
   $$
   The same holds, with the same right-hand side, if $|u - v|$ and $q_F(u, v)$ are replaced by $(u - v)^+$ and $q_F^+(u, v)$, or by $(v - u)^+$ and $q_F^+(v, u)$.
:::

## 직관

엔트로피 해의 정의는 해 $u$와 상수 $k$를 견줍니다. 우리가 바라는 것은 두 해 $u$와 $v$를 견주는 것입니다. $k$ 자리에 $v(x, t)$를 넣고 싶지만, $v(x, t)$는 적분하는 변수 $(x, t)$에 따라 변하므로 상수가 아닙니다.

해결은 변수를 둘로 나누는 것입니다. $u$는 점 $p$에서, $v$는 다른 점 $p'$에서 봅니다. $p'$을 고정하면 $v(p')$은 상수이므로 $u$의 부등식에 $k = v(p')$으로 넣을 수 있고, $p$를 고정하면 $u(p)$를 $v$의 부등식에 넣을 수 있습니다. 시험함수로는 $p$와 $p'$이 가까울 때만 $0$이 아닌 $\psi(p)\varrho_\varepsilon(p - p')$을 씁니다. 두 부등식을 더하면 $\varrho_\varepsilon$을 미분한 항, 곧 $\varepsilon \to 0$일 때 커지는 항이 서로 지워집니다. $p$로 미분한 것과 $p'$으로 미분한 것이 부호만 다르기 때문입니다. 남은 식에서는 $\varrho_\varepsilon$이 미분되지 않으므로 두 점을 안심하고 겹칠 수 있습니다.

두 유량함수가 다르면 $\varrho_\varepsilon$을 미분한 항이 다 지워지지 않고 $F - G$가 붙은 항이 남습니다. 이 항의 미분을 $v$ 쪽으로 옮기면 $v$의 위치에 대한 변화량이 나오고, 그것을 $V$로 잽니다.

## 증명

:::idea
$\psi(p)\varrho_\varepsilon(p - p')$을 시험함수로 하여 $k = v(p')$에서의 $u$의 부등식과 $k = u(p)$에서의 $v$의 부등식을 각각 나머지 변수로 적분하고 더한다. $\varepsilon \to 0$의 극한에서는 연속점을 따지지 않고 $\int_K |v(p - z) - v(p)|\,dp$가 작다는 것만 쓴다.
:::

:::hint
$p = (x, t)$, $p' = (y, s)$일 때 $\bigl(\frac{\partial}{\partial x} + \frac{\partial}{\partial y}\bigr)\bigl(\psi(x, t)\varrho_\varepsilon(x - y, t - s)\bigr)$는 무엇인가?
:::

:::hint
(3)에서 남는 항에는 $\frac{\partial}{\partial y}$가 시험함수에 걸려 있다. 차분몫으로 바꾸고 $y$를 평행이동하면 차분이 $v$로 옮겨 간다.
:::

:::proof
(1)과 (2)는 (3)의 증명에서 $G = F$인 경우로 함께 얻는다.

**준비.** 세 경우를 한꺼번에 다룬다. 실수 $a$, $b$와 국소 립시츠인 $H$에 대하여 $(A(a, b), Q_H(a, b))$는 다음 셋 가운데 하나이다.
$$
\begin{gathered}
\bigl(|a - b|,\ q_H(a, b)\bigr), \\
\bigl((a - b)^+,\ q_H^+(a, b)\bigr), \\
\bigl((b - a)^+,\ q_H^+(b, a)\bigr)
\end{gathered}
$$
"엔트로피 (5)"는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 번호이다. 정의의 (나)와 엔트로피 (5)에 의해, 모든 실수 $b$에서 $A(u, b)$와 $Q_F(u, b)$는 (나) 꼴의 부등식을 만족하고, 모든 실수 $a$에서 $A(a, v)$와 $Q_G(a, v)$도 그렇다. 또 $[\alpha, \beta]$의 원소들에서 $|A(a, b) - A(a, b')| \le |b - b'|$이고, $H$의 $[\alpha, \beta]$에서의 립시츠 상수가 $\Lambda_H$이면 $|Q_H(a, b) - Q_H(a, b')| \le \Lambda_H|b - b'|$이며, $Q_H$는 $H$에 대하여 선형이다. $E = F - G$라 하면 $Q_G = Q_F - Q_E$이다. $\Lambda$를 $[\alpha, \beta]$에서의 $F$의 립시츠 상수라 하자.

$0 \le \psi \in C_c^1(G_T)$라 하자. $\psi$가 그 밖에서 $0$인 상자 $K = [-R, R] \times [s_0, s_1] \subseteq G_T$를 잡고, $\varepsilon$은 $K$의 점에서의 거리가 $2\varepsilon$ 이하인 점이 모두 $G_T$에 들 만큼 작다고 하자. $\varrho_\varepsilon$은 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 $n = 2$의 핵이다. 점 $p = (x, t)$, $p' = (y, s)$에 대하여
$$
\Phi(p, p') = \psi(p)\,\varrho_\varepsilon(p - p')
$$
로 둔다. $\Phi$의 네 변수에 대한 편도함수를 차례로 $\partial_x$, $\partial_t$, $\partial_y$, $\partial_s$로 쓴다. $\varrho_\varepsilon(p - p')$의 $\partial_x$와 $\partial_y$는 부호만 다르고 $\partial_t$와 $\partial_s$도 그러므로
$$
\begin{aligned}
(\partial_x + \partial_y)\Phi &= \partial_1\psi(p)\,\varrho_\varepsilon(p - p'), \\
(\partial_t + \partial_s)\Phi &= \partial_2\psi(p)\,\varrho_\varepsilon(p - p')
\end{aligned}
$$
이다.

아래에서 적분하는 함수는 모두 $u(p)$, $v(p')$(또는 평행이동한 $v$)의 연속함수에 $(p, p')$의 연속함수를 곱하고 더한 것이다. $u(p)$와 $v(p')$은 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)에 의해 $G_T \frown G_T$에서 상자마다 적분가능하고, $q_F$와 $q_F^+$는 $F(\max)$와 $F(\min)$, $F$의 차이므로 [[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (iv), (v)에 의해 이 함수들도 그렇다. 단면도 같은 까닭으로 상자마다 적분가능하고, 전체는 유계이며 콤팩트 집합 밖에서 $0$이다. 따라서 반복적분의 (3)에 의해 두 순서의 단면 조건이 성립하고, [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (6)에 의해 적분의 순서를 바꿀 수 있다.

**두 부등식을 더하기.** $p'$을 고정하면 $\Phi(\cdot, p')$은 $0$ 이상인 $C_c^1(G_T)$의 원소이므로 $b = v(p')$으로 두어
$$
\begin{aligned}
&\int_{G_T} \bigl(A(u(p), v(p'))\,\partial_t\Phi \\
&\qquad + Q_F(u(p), v(p'))\,\partial_x\Phi\bigr)\,dp \ge 0
\end{aligned}
$$
이다. $p$를 고정하면 $\Phi(p, \cdot)$도 그러므로 $a = u(p)$로 두어
$$
\begin{aligned}
&\int_{G_T} \bigl(A(u(p), v(p'))\,\partial_s\Phi \\
&\qquad + Q_G(u(p), v(p'))\,\partial_y\Phi\bigr)\,dp' \ge 0
\end{aligned}
$$
이다. 첫째를 $p'$으로, 둘째를 $p$로 적분하여 더하고 $Q_G = Q_F - Q_E$를 쓰면
$$
\mathcal{A}_\varepsilon \ge \mathcal{E}_\varepsilon
$$
이다. 여기서
$$
\begin{aligned}
\mathcal{A}_\varepsilon &= \int_{G_T}\!\int_{G_T} \bigl(A(u(p), v(p'))\,\partial_2\psi(p) \\
&\qquad + Q_F(u(p), v(p'))\,\partial_1\psi(p)\bigr) \\
&\qquad \times \varrho_\varepsilon(p - p')\,dp'\,dp, \\
\mathcal{E}_\varepsilon &= \int_{G_T}\!\int_{G_T} Q_E(u(p), v(p')) \\
&\qquad \times \partial_y\Phi(p, p')\,dp'\,dp
\end{aligned}
$$
이다.

**$\mathcal{A}_\varepsilon$의 극한.** $p \in K$이면 $\int_{G_T} \varrho_\varepsilon(p - p')\,dp' = 1$이다. 그래서
$$
\begin{aligned}
\mathcal{A}_0 &= \int_{G_T} \bigl(A(u, v)\,\partial_2\psi \\
&\qquad + Q_F(u, v)\,\partial_1\psi\bigr)
\end{aligned}
$$
도 $\mathcal{A}_\varepsilon$의 식에서 $v(p')$을 $v(p)$로 바꾼 것이다. $C = \sup|\partial_2\psi| + \Lambda\sup|\partial_1\psi|$라 하고 $z = p - p'$으로 바꾸면
$$
\begin{aligned}
&|\mathcal{A}_\varepsilon - \mathcal{A}_0| \\
&\le C\int_K \int_{G_T} |v(p') - v(p)| \\
&\qquad\qquad \times \varrho_\varepsilon(p - p')\,dp'\,dp \\
&\le C \sup_{\lVert z \rVert \le \varepsilon} \int_K |v(p - z) - v(p)|\,dp
\end{aligned}
$$
이다. [[mollification-of-integrable-functions|상자마다 적분가능한 함수의 평행이동과 매끄럽게 하기]]의 (1)에 의해 $\varepsilon \to 0$일 때 오른쪽은 $0$으로 간다.

**$G = F$일 때.** $Q_E = 0$이므로 $\mathcal{E}_\varepsilon = 0$이고 $\mathcal{A}_0 = \lim_{\varepsilon \to 0}\mathcal{A}_\varepsilon \ge 0$이다. 이것이 (1)과 (2)이다. 여기서는 $V$에 관한 가정을 쓰지 않았다.

**(3).** $\mathcal{E}_\varepsilon$을 어림한다. $h > 0$이 작을 때
$$
\frac{\Phi(p, (y, s)) - \Phi(p, (y - h, s))}{h}
$$
는 $h \to 0$일 때 $\partial_y\Phi$로 고르게 수렴하고, 모두 하나의 콤팩트 집합 밖에서 $0$이다. $\mathcal{E}_\varepsilon$의 $\partial_y\Phi$를 이것으로 바꾼 적분에서 둘째 항의 $y$를 $y + h$로 옮기면
$$
\begin{aligned}
&\frac{1}{h}\int_{G_T}\!\int_{G_T} \bigl(Q_E(u(p), v(y, s)) \\
&\qquad - Q_E(u(p), v(y + h, s))\bigr) \\
&\qquad \times \Phi(p, (y, s))\,dp'\,dp
\end{aligned}
$$
가 되고, 그 절댓값은
$$
\begin{aligned}
&\frac{\ell}{h}\int_{G_T} |v(y + h, s) - v(y, s)| \\
&\qquad \times \Bigl(\int_{G_T} \Phi(p, p')\,dp\Bigr)\,dp'
\end{aligned}
$$
이하이다. $S(t) = \sup_x \psi(x, t)$로 두고, $\lVert p - p' \rVert \le \varepsilon$일 때의 $|\psi(p) - \psi(p')|$의 상한을 $\omega(\varepsilon)$이라 하자. $\psi$는 [[continuous-on-compact-is-uniformly-continuous|콤팩트 집합 위의 연속함수는 고르게 연속]]이라는 정리에 의해 고르게 연속이므로 $S$는 연속이고 $\omega(\varepsilon) \to 0$이다. 안쪽 적분은 $S(s) + \omega(\varepsilon)$ 이하이고, $s \notin [s_0 - \varepsilon, s_1 + \varepsilon]$이거나 $|y| > R + \varepsilon$이면 $0$이다. 시각 $s$마다 $y$로 먼저 적분하여 $V$의 가정을 쓰고 $h \to 0$으로 보내면
$$
|\mathcal{E}_\varepsilon| \le \ell V\int_{s_0 - \varepsilon}^{s_1 + \varepsilon} \bigl(S(s) + \omega(\varepsilon)\bigr)\,ds
$$
이고, $\varepsilon \to 0$으로 보내면 $\mathcal{A}_0 \ge -\ell V\int_0^T S$이다.
:::

## 예시와 반례

:::example[둘째 해가 상수일 때]
$v$가 상수 $k$이면 (1)은 엔트로피 해의 정의의 (나)이고, $V = 0$으로 둘 수 있으므로 (3)의 오차항도 $0$입니다. 상수는 어떤 유량함수에서나 엔트로피 해이기 때문에 이 경우에는 $G$가 무엇인지가 아무 구실을 하지 않습니다.
:::

:::example[오차항이 실제로 나오는 경우]
$F(s) = cs$, $G = 0$이고 두 해의 초깃값이 모두 $x < 0$에서 $0$, $x \ge 0$에서 $1$이라 합시다($c > 0$). $u$는 이 계단을 빠르기 $c$로 옮긴 것이고 $v$는 그대로 있습니다. $|u - v|$는 $0 \le x < ct$에서 $1$이고 그 밖에서 $0$이므로 시각 $t$의 적분은 $ct$입니다. $\ell = c$, $V = 1$이므로 (3)의 오차항이 허용하는 늘어남 $\ell Vt = ct$와 꼭 같습니다.
:::

:::counterexample[약한 해 둘에는 쓸 수 없다]
[[nonuniqueness-of-weak-solutions|약한 해가 유일하지 않은 예]]의 팽창 충격파 $w_1$과 희박파 $w_2$는 버거스 방정식의 약한 해이고 초깃값이 같습니다. 시각 $t$에서 $\int_{\mathbb{R}} |w_1 - w_2|\,dx = \frac{t}{4}$는 늘어납니다. $w_1$이 엔트로피 해가 아니어서 $w_1$의 부등식에 $k = w_2(p')$을 넣는 단계를 쓸 수 없습니다.
:::

## 확인 질문

:::check[증명에서 $\varrho_\varepsilon$의 미분이 남아 있었다면 무엇이 곤란한가?]
$\int |\partial_1\varrho_\varepsilon|$은 $\frac{1}{\varepsilon}$의 크기로 커집니다. 반면 $\int_K |v(p - z) - v(p)|\,dp$는 $0$으로 간다는 것만 알고 얼마나 빨리 가는지는 모릅니다. 둘의 곱이 작다고 말할 수 없습니다. 그래서 더했을 때 이 항들이 지워지는 것이 증명의 핵심입니다.
:::

:::check[(3)에서 $v$의 변화량만 쓰고 $u$의 변화량은 쓰지 않는 까닭은 무엇인가?]
$Q_G = Q_F - Q_E$로 적어 남는 미분이 모두 $v$의 변수 $y$에 걸리게 했기 때문입니다. $Q_F = Q_G + Q_E$로 적으면 $x$의 미분이 남고 $u$의 변화량을 쓰게 됩니다. 두 해 가운데 하나의 변화량만 알면 됩니다.
:::
