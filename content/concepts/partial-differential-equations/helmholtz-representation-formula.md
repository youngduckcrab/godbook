---
title: 헬름홀츠 방정식의 표현 공식
title_en: Representation Formula for the Helmholtz Equation
aliases: [그린의 표현 공식, 헬름홀츠–키르히호프 적분 정리, "Green's representation formula", Helmholtz–Kirchhoff integral theorem]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35C15", "35B40"]
level: grad
summary: 헬름홀츠 방정식의 해의 안쪽 값을 경계에서의 값과 법선도함수로 적는다. 물체 바깥의 방사하는 해에서도 같은 식이 성립한다는 것, 공간 전체에서 방사하는 해는 영함수뿐이라는 것, 방사하는 해가 멀리에서 줄어드는 빠르기를 증명한다.
requires: [fundamental-solution-of-the-helmholtz-equation, bounded-domain-with-smooth-boundary, divergence-theorem-on-smooth-domains, surface-integral-on-a-smooth-boundary, radiation-condition, polar-coordinates-in-rn, spherical-mean-in-rn]
proof: full
sources:
  - ref: mansuripur-scattering-tutorial
    loc: "4절 식 (22)–(23) pp.4–5"
    checked: original
    note: "출처는 안쪽으로 향하는 법벡터와 4π 를 나누지 않은 exp(ik₀r)/r 을 쓰므로 부호와 상수가 다르다. 디랙의 델타로 계산하고, 멀리 있는 구면의 기여는 장이 f(θ, φ)exp(ik₀r)/r 꼴이라고 놓고 버린다. 출처의 Example(p.5)은 S 가 작은 구면일 때 적분이 중심의 값으로 가는 것을 계산하며, 이 항목의 증명에서 떼어 낸 작은 공의 몫과 같다. 이 항목은 작은 공을 떼어 내고, 큰 구면의 기여가 0 으로 간다는 것을 방사 조건에서 끌어낸다."
  - ref: liu-sun-zhang-generalized-rellich
    loc: "2절 식 (2.4) p.2, 그 뒤의 설명 p.3"
    checked: original
    note: "평면에서 (2)의 식을 나가는 해의 정의로 쓰고, k 의 허수부가 0 이상이면 좀머펠트 조건과 같다는 것을 다른 문헌에 맡긴다."
  - ref: graessle-sauter-dtn-sphere
    loc: "3.1절 식 (3.2a)–(3.2b) p.4, 식 (3.3)과 Proposition 3.2 의 1 p.5"
    checked: original
    note: "공의 바깥에서 점마다의 좀머펠트 조건 (3.3)을 만족하는 디리클레 문제의 해가 더 센 조건 (3.2a)도 만족한다고 적는다. s = −ik 로 옮기면 그 두 차수는 (4)의 것과 같다. 출처의 둘째 식은 반지름 방향의 도함수만 말하고, 이 항목은 편도함수마다 말한다."
  - ref: dalla-riva-luzzini-musolino-obstacle-scattering
    loc: "1절 식 (3)과 그 뒤의 설명 p.3"
    checked: original
    note: "3차원에서 k 가 0 이 아니면 좀머펠트 조건에서 해가 무한대에서 0 으로 간다는 것이 나온다고 적고 다른 책을 가리킨다. (4)의 첫 식은 그 빠르기를 준다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 $2$ 또는 $3$이고 $k > 0$이다. (1)에서만 $n = 3$일 때 $k$는 $\operatorname{Im} k \ge 0$인 복소수여도 된다. $\Phi_k$는 [[fundamental-solution-of-the-helmholtz-equation|헬름홀츠 방정식의 기본해]]이고, $x \ne y$일 때
$$
\begin{aligned}
&\partial_{\nu(y)}\Phi_k(x - y) \\
&\quad = -\langle (\operatorname{grad}\Phi_k)(x - y), \nu(y) \rangle
\end{aligned}
$$
로 쓴다. 이것은 $x$를 고정하고 $\Phi_k(x - y)$를 $y$의 함수로 보아 $\nu(y)$ 방향으로 미분한 값이다. 경계가 매끄러운 것은 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]], $C^1(\overline{\Omega})$는 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]], 경계 위의 적분은 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 것이다. 복소수값 함수는 실수부와 허수부가 모두 그럴 때 $C^2(\Omega)$, $C^1(\overline{\Omega})$에 든다고 하고, 적분도 실수부와 허수부로 나누어 정한다.

1. (**안쪽**) $\Omega \subseteq \mathbb{R}^n$은 경계가 매끄러운 유계 열린집합, $\nu$는 바깥쪽 단위법벡터이고 $u \in C^2(\Omega) \cap C^1(\overline{\Omega})$이며 $f = -\operatorname{lap} u - k^2u$가 $\Omega$에서 유계라 하자. $x \notin \partial\Omega$에서
   $$
   \begin{aligned}
   &\int_{\partial\Omega}\bigl(\Phi_k(x - y)\,\partial_\nu u(y) \\
   &\quad - u(y)\,\partial_{\nu(y)}\Phi_k(x - y)\bigr)\,d\sigma \\
   &\ + \int_{\Omega - \{x\}}\Phi_k(x - y)f(y)\,dy
   \end{aligned}
   $$
   의 값은 $x \in \Omega$이면 $u(x)$이고 $x \notin \overline{\Omega}$이면 $0$이다.
2. (**바깥쪽**) $D \subseteq \mathbb{R}^n$은 경계가 매끄러운 유계 열린집합, $\nu$는 $D$의 바깥쪽 단위법벡터이고 $E = \mathbb{R}^n - \overline{D}$라 하자. $u : E \to \mathbb{C}$가 두 번 연속미분가능하고 $u$와 일계 편도함수가 $\overline{E}$의 연속함수로 넓혀지며, $E$에서 $\operatorname{lap} u + k^2u = 0$이고 $u$가 [[radiation-condition|방사 조건]]을 만족한다고 하자. $x \notin \partial D$에서
   $$
   \begin{aligned}
   &\int_{\partial D}\bigl(u(y)\,\partial_{\nu(y)}\Phi_k(x - y) \\
   &\qquad - \Phi_k(x - y)\,\partial_\nu u(y)\bigr)\,d\sigma(y)
   \end{aligned}
   $$
   의 값은 $x \in E$이면 $u(x)$이고 $x \in D$이면 $0$이다. $E$가 연결이 아니어도 된다.
3. (**공간 전체의 방사하는 해**) $u : \mathbb{R}^n \to \mathbb{C}$가 두 번 연속미분가능하고 $\mathbb{R}^n$에서 $\operatorname{lap} u + k^2u = 0$이며 방사 조건을 만족하면 $u = 0$이다.
4. (**줄어드는 빠르기**) $R_1 > R_0 \ge 0$이고 $u$가 $\{x : \lVert x \rVert > R_0\}$에서 방사하는 해이면, 실수 $C$가 있어 $r = \lVert x \rVert \ge 2R_1$인 모든 $x$와 $j = 1, \dots, n$에서
   $$
   \begin{aligned}
   &|u(x)| \le Cr^{-(n-1)/2}, \\
   &|\partial_ju(x) - ik\hat{x}_ju(x)| \\
   &\quad \le Cr^{-(n+1)/2}
   \end{aligned}
   $$
   이다($\hat{x} = r^{-1}x$). 따라서 $\partial_ru = \langle \operatorname{grad} u, \hat{x} \rangle$에서 $|\partial_ru - iku| \le nCr^{-(n+1)/2}$이고, 방사하는 해는 점마다의 좀머펠트 방사 조건도 만족한다.
:::

:::english
Let $n$ be $2$ or $3$ and $k > 0$; in (1) only, for $n = 3$ the number $k$ may also be complex with $\operatorname{Im} k \ge 0$. $\Phi_k$ is the fundamental solution of the Helmholtz equation, and for $x \ne y$
$$
\begin{aligned}
&\partial_{\nu(y)}\Phi_k(x - y) \\
&\quad = -\langle (\operatorname{grad}\Phi_k)(x - y), \nu(y) \rangle,
\end{aligned}
$$
the derivative of $\Phi_k(x - y)$ in $y$ in the direction $\nu(y)$. A complex-valued function belongs to $C^2(\Omega)$ or $C^1(\overline{\Omega})$ if its real and imaginary parts do, and integrals are taken for the two parts separately.

1. (**Inside**) Let $\Omega \subseteq \mathbb{R}^n$ be a bounded open set with smooth boundary and outward unit normal $\nu$, let $u \in C^2(\Omega) \cap C^1(\overline{\Omega})$ and let $f = -\operatorname{lap} u - k^2u$ be bounded in $\Omega$. For $x \notin \partial\Omega$ the value of
   $$
   \begin{aligned}
   &\int_{\partial\Omega}\bigl(\Phi_k(x - y)\,\partial_\nu u(y) \\
   &\quad - u(y)\,\partial_{\nu(y)}\Phi_k(x - y)\bigr)\,d\sigma \\
   &\ + \int_{\Omega - \{x\}}\Phi_k(x - y)f(y)\,dy
   \end{aligned}
   $$
   is $u(x)$ if $x \in \Omega$ and $0$ if $x \notin \overline{\Omega}$.
2. (**Outside**) Let $D \subseteq \mathbb{R}^n$ be a bounded open set with smooth boundary, $\nu$ the unit normal pointing out of $D$, and $E = \mathbb{R}^n - \overline{D}$. Let $u : E \to \mathbb{C}$ be twice continuously differentiable, let $u$ and its first derivatives extend continuously to $\overline{E}$, and let $u$ satisfy $\operatorname{lap} u + k^2u = 0$ in $E$ and the **radiation condition**. For $x \notin \partial D$ the value of
   $$
   \begin{aligned}
   &\int_{\partial D}\bigl(u(y)\,\partial_{\nu(y)}\Phi_k(x - y) \\
   &\qquad - \Phi_k(x - y)\,\partial_\nu u(y)\bigr)\,d\sigma(y)
   \end{aligned}
   $$
   is $u(x)$ if $x \in E$ and $0$ if $x \in D$. $E$ need not be connected.
3. (**Outgoing solutions on the whole space**) If $u : \mathbb{R}^n \to \mathbb{C}$ is twice continuously differentiable with $\operatorname{lap} u + k^2u = 0$ in $\mathbb{R}^n$ and satisfies the radiation condition, then $u = 0$.
4. (**Rate of decay**) If $R_1 > R_0 \ge 0$ and $u$ is an outgoing solution in $\{x : \lVert x \rVert > R_0\}$, there is a real $C$ with
   $$
   \begin{aligned}
   &|u(x)| \le Cr^{-(n-1)/2}, \\
   &|\partial_ju(x) - ik\hat{x}_ju(x)| \\
   &\quad \le Cr^{-(n+1)/2}
   \end{aligned}
   $$
   for all $x$ with $r = \lVert x \rVert \ge 2R_1$ and $j = 1, \dots, n$, where $\hat{x} = r^{-1}x$. Hence $|\partial_ru - iku| \le nCr^{-(n+1)/2}$ for $\partial_ru = \langle \operatorname{grad} u, \hat{x} \rangle$, and outgoing solutions also satisfy the pointwise Sommerfeld radiation condition.
:::

## 직관

방 안의 소리를 알고 싶은데 벽에만 마이크를 달 수 있다고 합시다. 방 안에 소리를 내는 것이 없다면 벽에서 잰 압력과 그 기울기만으로 방 안 모든 곳의 압력을 계산할 수 있습니다. 그것을 식으로 적은 것이 (1)입니다.

식의 두 항은 벽에 놓은 두 종류의 원천으로 읽을 수 있습니다. $\Phi_k(x - y)$가 곱해진 항은 벽의 점 $y$마다 놓은 점원이고 그 세기는 압력의 기울기입니다. $\partial_{\nu(y)}\Phi_k(x - y)$가 곱해진 항은 부호가 반대인 점원 둘을 바짝 붙여 놓은 것이고 그 세기는 압력입니다. 두 원천이 만드는 파동은 방 안에서는 본래의 소리와 같고 방 밖에서는 서로 지워집니다.

물체 바깥에서는 벽이 하나 더 있는 셈입니다. 물체의 겉면과 함께 아주 큰 구면도 경계로 넣어야 하기 때문입니다. 큰 구면에서 오는 몫은 바깥에서 들어오는 파동입니다. 방사 조건은 바로 그런 파동이 없다고 말하므로 그 몫이 사라지고 물체 겉면의 적분만 남습니다. 물체가 없으면 겉면의 적분도 없으므로 (3)이 나옵니다. 원천도 물체도 없는 곳에서 저절로 나가는 파동은 없습니다.

경계값과 법선도함수를 둘 다 알아야 식을 쓸 수 있다는 점에 주의하십시오. 둘은 마음대로 정할 수 있는 것이 아니라 서로 얽혀 있습니다. 하나만 주어진 문제를 풀려면 이 식을 방정식으로 바꾸는 일이 더 필요합니다.

## 증명

:::idea
$u$와 기본해에 그린의 둘째 항등식을 쓴다. 안쪽에서는 특이점을 작은 공으로 떼어 내고, 바깥에서는 큰 공으로 자른 뒤 방사 조건으로 큰 구면의 항을 없앤다.
:::

:::hint
$x$를 중심으로 하는 작은 구면에서 기본해의 유량은 $-1$로 간다.
:::

:::hint
큰 구면에서 $\Phi\,\partial_ru - u\,\partial_r\Phi = \Phi(\partial_ru - iku) - u(\partial_r\Phi - ik\Phi)$이다.
:::

:::proof
$a$, $b$가 복소수이고 $t > 0$이면 $2|ab| \le t|a|^2 + t^{-1}|b|^2$이다. 그린 항등식의 양쪽은 두 함수에 대하여 저마다 선형이므로 복소수값 함수에도 그대로 쓴다.

**(1).** $f$와 $u$가 유계이므로 $\operatorname{lap} u = -f - k^2u$는 유계이고 연속이며 $\Omega$에서 절대적분가능하다. $x$를 고정하고 $\Psi(y) = \Phi_k(x - y)$로 쓰자. 기본해의 (1)에 의해 $y \ne x$에서 $\Psi$는 매끄럽고 $\operatorname{lap}\Psi = -k^2\Psi$이다.

$x \notin \overline{\Omega}$이면 $\Psi$는 $\overline{\Omega}$를 품는 열린집합에서 매끄러우므로 그린 항등식의 (4)에서
$$
\begin{aligned}
&\int_{\partial\Omega}(\Psi\,\partial_\nu u - u\,\partial_\nu\Psi)\,d\sigma \\
&\ = \int_\Omega(\Psi\operatorname{lap} u - u\operatorname{lap}\Psi) \\
&\ = -\int_\Omega\Psi f
\end{aligned}
$$
이고 $\partial_\nu\Psi(y) = \partial_{\nu(y)}\Phi_k(x - y)$이다.

$x \in \Omega$라 하자. $C(x, \varepsilon) \subseteq \Omega$인 $\varepsilon > 0$에서 $\Omega_\varepsilon = \Omega - C(x, \varepsilon)$의 경계는 매끄럽고, 그 바깥쪽 단위법벡터는 $\partial\Omega$에서 $\nu$, 작은 구면의 점 $y = x + \varepsilon\omega$에서 $-\omega$이다(경계가 매끄러운 유계 열린집합의 (5)의 (ii)). 경계 위의 적분은 두 부분의 합이다(매끄러운 경계 위의 적분의 (3)의 (iii)). 작은 구면에서 법선 방향의 미분은
$$
\begin{aligned}
&-\langle \operatorname{grad} u(y), \omega \rangle, \\
&\langle (\operatorname{grad}\Phi_k)(-\varepsilon\omega), \omega \rangle \\
&\quad = -\partial_r\Phi_k(-\varepsilon\omega)
\end{aligned}
$$
이다. 앞은 $u$의 것이고 뒤는 $\Psi$의 것이다. 앞의 경우와 같은 계산을 $\Omega_\varepsilon$에서 하면
$$
\begin{aligned}
&\int_{\partial\Omega}(\Psi\,\partial_\nu u - u\,\partial_\nu\Psi)\,d\sigma \\
&\quad + \int_{\Omega_\varepsilon}\Psi f \\
&\ = \int_{\lVert y - x \rVert = \varepsilon}\Psi\,\langle \operatorname{grad} u, \omega \rangle\,d\sigma \\
&\quad - \int_{\lVert y - x \rVert = \varepsilon}u\,\partial_r\Phi_k(x - y)\,d\sigma
\end{aligned}
$$
이다. $\varepsilon \to 0+$으로 보내자. $\operatorname{grad} u$는 $x$ 둘레에서 유계이므로 오른쪽의 첫 항은 기본해의 (2)의 (ii)에 의해 $0$으로 간다. 둘째 항에서 $\partial_r\Phi_k$는 구면 위에서 상수이고 그 적분은 기본해의 (2)의 (i)에 의해 $-1$로 가며, 구면 위의 $|u(y) - u(x)|$의 최댓값은 $0$으로 간다. 따라서 둘째 항은 빼는 부호까지 넣어 $u(x)$로 간다. 왼쪽에서는 $|f| \le M$일 때
$$
\begin{aligned}
&\Bigl|\int_{\Omega - \{x\}}\Psi f - \int_{\Omega_\varepsilon}\Psi f\Bigr| \\
&\quad \le M\int_{\{0 < \lVert z \rVert < 2\varepsilon\}}|\Phi_k(z)|\,dz
\end{aligned}
$$
이다. $|\Phi_k|$는 연속이고 원점 둘레의 공에서 절대적분가능하므로(기본해의 (2)의 (iii)) [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (1)에 의해 오른쪽은 $0$으로 간다.

**(2).** $x \in E$이거나 $x \in D$라 하자. $r > \lVert x \rVert$와 $\overline{D} \subseteq B(0, r)$를 만족하는 $r$을 잡고 $G = B(0, r) - \overline{D}$로 둔다. $G$의 경계는 매끄럽고 바깥쪽 단위법벡터는 큰 구면에서 $\hat{y}$, $\partial D$에서 $-\nu$이다. $u$를 $G$로 제한한 것에 (1)을 $f = 0$으로 쓰면, $x \in E$에서 $u(x)$이고 $x \in D$에서 $0$인 값은
$$
\begin{aligned}
&\int_{\lVert y \rVert = r}\bigl(\Psi\,\partial_ru - u\,\partial_r\Psi\bigr)\,d\sigma \\
&\ + \int_{\partial D}\bigl(u\,\partial_\nu\Psi - \Psi\,\partial_\nu u\bigr)\,d\sigma
\end{aligned}
$$
와 같다. 둘째 적분이 (2)의 식이므로 첫째 적분 $I_r$이 $r \to \infty$일 때 $0$으로 감을 보이면 된다. $\Phi_k(-z) = \Phi_k(z)$이므로 $\Psi(y) = \Phi_k(y - x)$이고, 방사 조건의 (2)의 (i)에 의해 $\Psi$는 방사하는 해이다. 둘째 힌트의 등식과 $2|ab| \le t|a|^2 + t^{-1}|b|^2$에서 모든 $t > 0$에 대하여
$$
\begin{aligned}
&2|I_r| \\
&\ \le t\int_{\lVert y \rVert = r}(|\Psi|^2 + |u|^2)\,d\sigma \\
&\quad + \frac{1}{t}\int_{\lVert y \rVert = r}|\partial_ru - iku|^2\,d\sigma \\
&\quad + \frac{1}{t}\int_{\lVert y \rVert = r}|\partial_r\Psi - ik\Psi|^2\,d\sigma
\end{aligned}
$$
이다. 방사 조건의 (4)의 (ii)에 의해 첫 적분은 큰 $r$에서 $r$와 상관없는 수 $C'$ 이하이고, 뒤의 두 적분은 방사 조건에 의해 $0$으로 간다. $t$를 작게 잡은 뒤 $r \to \infty$로 보내면 $I_r \to 0$이다.

**(3).** $\Omega = B(0, r)$, $r > \lVert x \rVert$에 (1)을 쓰면 $u(x)$는 (2)의 $I_r$과 같은 적분이고, 같은 까닭으로 $0$으로 간다.

**(4).** $D = B(0, R_1)$로 (2)를 쓰면 $\lVert x \rVert > R_1$에서
$$
\begin{aligned}
&u(x) \\
&\ = \int_{\lVert y \rVert = R_1}\bigl(u(y)\,\partial_{\nu(y)}\Phi_k(x - y) \\
&\qquad - \Phi_k(x - y)\,\partial_\nu u(y)\bigr)\,d\sigma(y)
\end{aligned}
$$
이다. 구면 위의 적분은 [[spherical-mean-in-rn|구면 위의 평균]]의 상수배이므로(매끄러운 경계 위의 적분의 (4)) 그 항목의 (5)의 (iii)에 의해 적분 안에서 $x$로 미분할 수 있다. 구면에서 $|u|$와 $\lVert \operatorname{grad} u \rVert$은 유계이다. $z = x - y$로 쓰자. $r = \lVert x \rVert \ge 2R_1$이면 $\lVert z \rVert \ge \frac{r}{2} \ge R_1$이고
$$
\begin{aligned}
&\lVert \hat{z} - \hat{x} \rVert \\
&\ \le \Bigl\lVert \frac{z - x}{r} \Bigr\rVert + \Bigl|\frac{1}{\lVert z \rVert} - \frac{1}{r}\Bigr|\lVert z \rVert \\
&\ \le \frac{2R_1}{r}
\end{aligned}
$$
이다. 아래에서 $O$는 $u$, $n$, $k$, $R_1$로 정해지는 상수를 곱한 것 이하라는 뜻이고 $q = \frac{n+1}{2}$이다. 기본해의 (5)를 $R = \frac{1}{2}R_1$로 쓴다. 그 (ii)에서 $y = 0$으로 두면 $\Phi_k(z) = O(r^{1-q})$이고, (i)에서
$$
\begin{aligned}
\partial_j\Phi_k(z) &= ik\hat{z}_j\Phi_k(z) + O(r^{-q}), \\
\partial_j\partial_l\Phi_k(z) &= -k^2\hat{z}_j\hat{z}_l\Phi_k(z) \\
&\quad + O(r^{-q})
\end{aligned}
$$
이다. 그러므로 $\Phi_k(z)$와 $\partial_l\Phi_k(z)$는 $O(r^{1-q})$이고, $u(x) = O(r^{1-q})$이다. 또 $\hat{z}_j$를 $\hat{x}_j$로 바꾸면 생기는 차도 $O(r^{-q})$이므로
$$
\begin{aligned}
&\partial_j\Phi_k(z) - ik\hat{x}_j\Phi_k(z) \\
&\quad = O(r^{-q}), \\
&\partial_j\partial_l\Phi_k(z) - ik\hat{x}_j\,\partial_l\Phi_k(z) \\
&\quad = O(r^{-q})
\end{aligned}
$$
이다. 표현 공식에서 $\partial_ju - ik\hat{x}_ju$의 피적분함수는 이 두 차에 구면 위의 유계인 함수를 곱해 더한 것이므로 둘째 부등식이 나온다. $\hat{x}_j$를 곱해 $j$에 대하여 더하면 $|\partial_ru - iku| \le nCr^{-q}$이고, $r^{(n-1)/2}$을 곱한 것은 $0$으로 간다.
:::

## 예시와 반례

:::example[공의 중심에서 평균값 성질을 다시 얻기]
$n = 3$, $\Omega = B(0, a)$, $f = 0$이라 합시다. 구면의 점 $y$에서 $\Phi_k(-y) = \frac{e^{ika}}{4\pi a}$이고 $\partial_{\nu(y)}\Phi_k(-y) = \bigl(ik - \frac{1}{a}\bigr)\frac{e^{ika}}{4\pi a}$입니다. $m = \mathsf{m}(u(a\omega))$, $d = \mathsf{m}(\partial_\nu u(a\omega))$로 쓰면 (1)은
$$
u(0) = ae^{ika}\Bigl(d - \Bigl(ik - \frac{1}{a}\Bigr)m\Bigr)
$$
입니다. $u$를 $\overline{u}$로 바꾸어 (1)을 쓰고 켤레를 취하면 $i$를 $-i$로 바꾼 식도 얻습니다. 둘에서 $d$를 없애면 $u(0)(e^{-ika} - e^{ika}) = -2ikam$이므로 $m = \frac{\sin(ka)}{ka}u(0)$입니다. 헬름홀츠 방정식의 평균값 성질과 같은 식입니다.
:::

:::example[공 바깥의 구면파]
$n = 3$, $D = B(0, a)$이고 $u(x) = \frac{e^{ikr}}{r}$이라 합시다. $u = 4\pi\Phi_k$이므로 방사하는 해입니다. $x = 0 \in D$에서 (2)의 적분을 계산하면, 구면에서 $u$와 $\Phi_k(-y)$가 비례하고 두 법선도함수도 같은 비이므로 피적분함수가 $0$입니다. 물체 안에서 $0$이 된다는 (2)의 둘째 말과 맞습니다.
:::

:::counterexample[방사 조건을 뺀 바깥쪽 공식]
$n = 3$이고 $u(x) = \frac{\sin(kr)}{r}$라 하고 $D = B(0, a)$로 잡읍시다. $u$는 공간 전체의 해로 넓혀지므로 $x \in E$에서 $\Omega = D$에 (1)을 쓰면 (2)의 적분은 $0$입니다. 그러나 $u$는 $E$에서 영함수가 아닙니다. 이 정상파에는 밖에서 들어오는 파동이 섞여 있고, 그 몫은 물체의 겉면만 보아서는 나오지 않습니다.
:::

:::counterexample[경계값과 법선도함수를 따로 고르기]
$\partial D$ 위의 연속함수 $g$와 $h$를 마음대로 골라 (2)의 $u$와 $\partial_\nu u$ 자리에 넣어도 $E$에서 방사하는 해는 나옵니다. 그러나 그 해의 경계값이 $g$라는 보장은 없습니다. $n = 3$, $D = B(0, 1)$에서 $g = 1$, $h = 0$을 넣고 경계로 가면 값은 $\frac{1}{2}\bigl(1 + e^{2ik} + \frac{i}{k}(e^{2ik} - 1)\bigr)$이 되어 $k = \frac{\pi}{2}$에서 $-\frac{2i}{\pi}$입니다. 경계값이 $1$인 방사하는 해의 법선도함수는 $0$이 아니라 $ik - 1$이기 때문입니다.
:::

## 확인 질문

:::check[(1)에서 $x$를 $\Omega$의 경계 밖으로 옮기면 값이 $u(x)$에서 $0$으로 갑자기 바뀝니다. 적분이 연속이 아닌가요?]
경계를 건너는 점에서는 연속이 아닙니다. $x$가 $\partial\Omega$에 들지 않는 동안에는 $x$의 매끄러운 함수이지만, $u(y)\,\partial_{\nu(y)}\Phi_k(x - y)$의 적분은 경계를 건널 때 값이 뜁니다. 경계 위의 점 자체는 이 항목에서 다루지 않습니다.
:::

:::check[공 $B(0, R)$ 밖에서 방사하는 해 $u$가 공 안까지 해로 넓혀지면 어떻게 되나요?]
$\mathbb{R}^n$ 전체의 방사하는 해가 되므로 (3)에 의해 $u = 0$입니다. 영함수가 아닌 방사하는 해는 어딘가에 원천이나 물체가 있어야 합니다.
:::
