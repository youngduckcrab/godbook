---
title: 먼 곳에서의 모양
title_en: Far Field Pattern
aliases: [원거리장, 원거리장 패턴, 산란 진폭, far field, far-field amplitude, radiation pattern]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35B40", "35P25"]
level: grad
summary: 방사하는 해는 멀리에서 퍼지는 파동 하나에 방향의 함수를 곱한 것과 같다. 그 함수가 하나뿐이고 매끄럽다는 것, 경계의 값으로 계산하는 식, 에너지 유량과의 관계, 원점을 옮길 때의 변화를 증명한다.
requires: [radiation-condition, surface-integral-on-a-smooth-boundary, fundamental-solution-of-the-helmholtz-equation, helmholtz-representation-formula, spherical-hankel-functions, hankel-functions, spherical-mean-in-rn]
proof: full
sources:
  - ref: hyvonen-schatzle-inverse-born-scattering
    loc: "2절 식 (2.3)–(2.4) p.3"
    checked: original
    note: "평면에서 평면파가 매질에 부딪힌 산란파의 전개를 적는다. 출처는 exp(iπ/4)/√(8πk) 를 밖으로 빼고 남은 것을 원거리장이라 부르므로, (4)의 A 는 출처의 것에 이 수를 곱한 것이다."
  - ref: liu-sun-zhang-generalized-rellich
    loc: "2절 식 (2.7) p.3"
    checked: original
    note: "평면에서 나가는 해가 exp(ik|x|)/√|x| 에 방향의 함수와 1/|x| 차수의 오차를 더한 것을 곱한 꼴이라는 것을 적고, 한켈 함수의 도함수의 식과 점근식 (2.6)에서 나온다고만 말한다. 상수를 따로 빼지 않으며 (4)의 A 와 같다."
  - ref: dalla-riva-luzzini-musolino-obstacle-scattering
    loc: "1절 p.3 끝의 전개, 식 (4) p.4"
    checked: original
    note: "3차원에서 물체의 바깥의 방사하는 해를 exp(ik|x|)/|x| 로 전개하고 그 계수를 원거리장이라 부른다. 식 (4)는 큰 구면 위의 적분으로 계수를 적은 것이며, D 의 자리에 큰 공을 넣은 (1)의 (ii)와 부호와 상수가 같다. 적분이 구면의 반지름에 따르지 않는다는 것도 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 $2$ 또는 $3$, $k > 0$, $R_0 \ge 0$이고 $u$는 $\{x \in \mathbb{R}^n : \lVert x \rVert > R_0\}$에서 [[radiation-condition|방사하는 해]]이다. $r = \lVert x \rVert$, $\hat{x} = r^{-1}x$, $\partial_ru = \langle \operatorname{grad} u, \hat{x} \rangle$으로 쓴다. $\mathbb{S}^{n-1}$은 단위구면이고 그 위의 적분은 공 $B(0, 1)$의 [[surface-integral-on-a-smooth-boundary|경계 위의 적분]]이다. $\Phi_k$와 수 $a_3 = \frac{1}{4\pi}$, $a_2 = \frac{e^{i\pi/4}}{\sqrt{8\pi k}}$는 [[fundamental-solution-of-the-helmholtz-equation|헬름홀츠 방정식의 기본해]]의 것이다. (1), (2), (5)는 $n = 2, 3$에서 성립한다.

1. (**모양 함수**) 모든 $R_1 > R_0$에 대하여 실수 $C$가 있어 $\lVert x \rVert \ge R_1$인 모든 $x$에서
   $$
   \begin{aligned}
   &\Bigl|u(x) - \frac{e^{ikr}}{r^{(n-1)/2}}A(\hat{x})\Bigr| \\
   &\quad \le Cr^{-(n+1)/2}
   \end{aligned}
   $$
   인 함수 $A : \mathbb{S}^{n-1} \to \mathbb{C}$가 정확히 하나 있다. 이 $A$를 $u$의 **먼 곳에서의 모양**(far field pattern)이라 한다.
   - (i) $A$는 $\mathbb{R}^n$에서 매끄러운 함수를 $\mathbb{S}^{n-1}$로 제한한 것이다.
   - (ii) $D$, $\nu$, $E$가 [[helmholtz-representation-formula|헬름홀츠 방정식의 표현 공식]]의 (2)와 같고 $u$가 그 항목의 (2)의 가정을 만족하는 $E$의 함수이면
     $$
     \begin{aligned}
     &A(\hat{x}) \\
     &\ = a_n\int_{\partial D}\bigl(u\,\partial_{\nu}e^{-ik\langle \hat{x}, y \rangle} \\
     &\qquad - e^{-ik\langle \hat{x}, y \rangle}\,\partial_\nu u\bigr)\,d\sigma(y)
     \end{aligned}
     $$
     이다. $\partial_\nu e^{-ik\langle \hat{x}, y \rangle} = -ik\langle \hat{x}, \nu(y) \rangle e^{-ik\langle \hat{x}, y \rangle}$은 $y$에 대한 미분이다. $u$가 $\lVert x \rVert > R_0$에서만 정해져 있으면, $C(0, R_0)$을 품고 경계가 매끄러운 유계 열린집합 $G$를 $D$의 자리에 넣으면 된다.
2. (**도함수와 유량**) $\lVert x \rVert \ge R_1$에서
   $$
   \begin{aligned}
   &\Bigl|\partial_ru(x) - \frac{ike^{ikr}}{r^{(n-1)/2}}A(\hat{x})\Bigr| \\
   &\quad \le C'r^{-(n+1)/2}
   \end{aligned}
   $$
   인 $C'$이 있다. 또 $r > R_0$에서
   $$
   \begin{aligned}
   &\int_{\lVert x \rVert = r}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma \\
   &\quad = k\int_{\mathbb{S}^{n-1}}|A|^2\,d\sigma
   \end{aligned}
   $$
   이고, $r \to \infty$일 때 $\int_{\lVert x \rVert = r}|u|^2\,d\sigma \to \int_{\mathbb{S}^{n-1}}|A|^2\,d\sigma$이다.
3. (**$3$차원의 예**) $n = 3$이면 다음과 같다.
   - (i) $y \in \mathbb{R}^3$일 때 $\Phi_k(x - y)$의 $A$는 $\dfrac{1}{4\pi}e^{-ik\langle \hat{x}, y \rangle}$이고, $(\partial_j\Phi_k)(x - y)$의 $A$는 $\dfrac{ik\hat{x}_j}{4\pi}e^{-ik\langle \hat{x}, y \rangle}$이다.
   - (ii) $Y$가 $l$차 구면조화함수일 때 $\mathsf{h}_l(kr)Y(\hat{x})$의 $A$는 $\dfrac{(-i)^{l+1}}{k}Y$이다. $\mathsf{h}_l$은 [[spherical-hankel-functions|구면 한켈 함수]]이다.
4. (**평면**) $n = 2$이면 (1)의 전개는 $u = \dfrac{e^{ikr}}{\sqrt{r}}\bigl(A(\hat{x}) + O(r^{-1})\bigr)$이고, 다음과 같다.
   - (i) $\Phi_k(x - y)$의 $A$는 $\dfrac{e^{i\pi/4}}{\sqrt{8\pi k}}e^{-ik\langle \hat{x}, y \rangle}$이다.
   - (ii) $l \ge 0$이 정수일 때 $\operatorname{Hk}_l(kr)(\hat{x}_1 \pm i\hat{x}_2)^l$의 $A$는 $\sqrt{\dfrac{2}{\pi k}}\,e^{-i\pi/4}(-i)^l(\hat{x}_1 \pm i\hat{x}_2)^l$이다. $\operatorname{Hk}_l$은 [[hankel-functions|한켈 함수]]이다.
5. (**원점 옮기기**) $b \in \mathbb{R}^n$이면 $u_b(x) = u(x + b)$는 $\lVert x \rVert > R_0 + \lVert b \rVert$에서 방사하는 해이고 그 먼 곳에서의 모양은
   $$
   A_b(\hat{x}) = e^{ik\langle \hat{x}, b \rangle}A(\hat{x})
   $$
   이다. 따라서 $|A|$는 원점을 어디에 두어도 같다.
:::

:::english
Let $n$ be $2$ or $3$, $k > 0$, $R_0 \ge 0$ and let $u$ be an outgoing solution in $\{x \in \mathbb{R}^n : \lVert x \rVert > R_0\}$. Write $r = \lVert x \rVert$, $\hat{x} = r^{-1}x$, $\partial_ru = \langle \operatorname{grad} u, \hat{x} \rangle$. Integrals over the unit sphere $\mathbb{S}^{n-1}$ are surface integrals over the boundary of $B(0, 1)$. $\Phi_k$ is the fundamental solution of the Helmholtz equation, $a_3 = \frac{1}{4\pi}$ and $a_2 = \frac{e^{i\pi/4}}{\sqrt{8\pi k}}$. Parts (1), (2), (5) hold for $n = 2, 3$.

1. (**Pattern**) There is exactly one function $A : \mathbb{S}^{n-1} \to \mathbb{C}$ such that for every $R_1 > R_0$ there is a real $C$ with
   $$
   \begin{aligned}
   &\Bigl|u(x) - \frac{e^{ikr}}{r^{(n-1)/2}}A(\hat{x})\Bigr| \\
   &\quad \le Cr^{-(n+1)/2}
   \end{aligned}
   $$
   for all $x$ with $\lVert x \rVert \ge R_1$. It is called the **far field pattern** of $u$.
   - (i) $A$ is the restriction to $\mathbb{S}^{n-1}$ of a smooth function on $\mathbb{R}^n$.
   - (ii) If $D$, $\nu$, $E$ are as in part (2) of the representation formula and $u$ is a function on $E$ satisfying its hypotheses, then
     $$
     \begin{aligned}
     &A(\hat{x}) \\
     &\ = a_n\int_{\partial D}\bigl(u\,\partial_{\nu}e^{-ik\langle \hat{x}, y \rangle} \\
     &\qquad - e^{-ik\langle \hat{x}, y \rangle}\,\partial_\nu u\bigr)\,d\sigma(y),
     \end{aligned}
     $$
     where $\partial_\nu e^{-ik\langle \hat{x}, y \rangle} = -ik\langle \hat{x}, \nu(y) \rangle e^{-ik\langle \hat{x}, y \rangle}$ is a derivative in $y$. If $u$ is only given for $\lVert x \rVert > R_0$, replace $D$ by any bounded open set $G$ with smooth boundary containing $C(0, R_0)$.
2. (**Derivative and flux**) There is $C'$ with
   $$
   \begin{aligned}
   &\Bigl|\partial_ru(x) - \frac{ike^{ikr}}{r^{(n-1)/2}}A(\hat{x})\Bigr| \\
   &\quad \le C'r^{-(n+1)/2}
   \end{aligned}
   $$
   for $\lVert x \rVert \ge R_1$. For $r > R_0$
   $$
   \begin{aligned}
   &\int_{\lVert x \rVert = r}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma \\
   &\quad = k\int_{\mathbb{S}^{n-1}}|A|^2\,d\sigma,
   \end{aligned}
   $$
   and $\int_{\lVert x \rVert = r}|u|^2\,d\sigma \to \int_{\mathbb{S}^{n-1}}|A|^2\,d\sigma$ as $r \to \infty$.
3. (**Examples in dimension 3**) Let $n = 3$.
   - (i) For $y \in \mathbb{R}^3$ the pattern of $\Phi_k(x - y)$ is $\dfrac{1}{4\pi}e^{-ik\langle \hat{x}, y \rangle}$, and that of $(\partial_j\Phi_k)(x - y)$ is $\dfrac{ik\hat{x}_j}{4\pi}e^{-ik\langle \hat{x}, y \rangle}$.
   - (ii) For a spherical harmonic $Y$ of degree $l$ the pattern of $\mathsf{h}_l(kr)Y(\hat{x})$ is $\dfrac{(-i)^{l+1}}{k}Y$, where $\mathsf{h}_l$ is the spherical Hankel function.
4. (**The plane**) For $n = 2$ the expansion in (1) reads $u = \dfrac{e^{ikr}}{\sqrt{r}}\bigl(A(\hat{x}) + O(r^{-1})\bigr)$, and:
   - (i) the pattern of $\Phi_k(x - y)$ is $\dfrac{e^{i\pi/4}}{\sqrt{8\pi k}}e^{-ik\langle \hat{x}, y \rangle}$;
   - (ii) for an integer $l \ge 0$ the pattern of $\operatorname{Hk}_l(kr)(\hat{x}_1 \pm i\hat{x}_2)^l$ is $\sqrt{\dfrac{2}{\pi k}}\,e^{-i\pi/4}(-i)^l(\hat{x}_1 \pm i\hat{x}_2)^l$, where $\operatorname{Hk}_l$ is the Hankel function.
5. (**Moving the origin**) For $b \in \mathbb{R}^n$ the function $u_b(x) = u(x + b)$ is an outgoing solution for $\lVert x \rVert > R_0 + \lVert b \rVert$ with pattern
   $$
   A_b(\hat{x}) = e^{ik\langle \hat{x}, b \rangle}A(\hat{x}) .
   $$
   Hence $|A|$ does not depend on the choice of the origin.
:::

## 직관

아주 먼 곳에서 물체를 보면 물체는 점처럼 보입니다. 물체에서 나온 파동도 점 하나에서 나온 파동처럼 $\frac{e^{ikr}}{r}$로 퍼집니다. 다만 방향마다 크기와 위상이 다를 수 있습니다. 앞쪽으로는 세고 옆쪽으로는 거의 나오지 않는 확성기를 떠올리면 됩니다. 방향마다의 크기와 위상을 복소수 하나로 적은 것이 $A(\hat{x})$입니다.

식 $e^{-ik\langle \hat{x}, y \rangle}$은 길이의 차이를 재는 것입니다. $y$에서 나온 파동은 원점에서 나온 파동보다 $\hat{x}$ 쪽의 먼 곳까지 $\langle \hat{x}, y \rangle$만큼 짧은 길을 갑니다. 그만큼 위상이 앞서므로 $e^{-ik\langle \hat{x}, y \rangle}$이 곱해집니다. 물체의 겉면에 놓은 원천들의 파동을 이 위상으로 더한 것이 (1)의 (ii)입니다.

먼 곳에서는 거리에 따른 모양이 이미 정해져 있으므로 재어서 새로 알 수 있는 것은 $A$뿐입니다. 레이더나 초음파 검사로 얻는 자료가 이것입니다. (2)는 모든 방향의 $|A|^2$을 더하면 물체를 떠나는 에너지가 된다고 말합니다.

(5)는 재는 사람이 원점을 어디로 잡느냐에 따라 $A$의 위상이 바뀐다는 뜻입니다. 크기 $|A|$는 바뀌지 않습니다. 그래서 크기만 재어서는 물체가 어디에 있는지 알 수 없습니다.

## 증명

:::idea
표현 공식으로 $u$를 공의 겉면에 놓은 원천들의 합으로 쓰고, 기본해의 멀리에서의 모습을 적분 안에 넣는다.
:::

:::hint
$\lVert y \rVert \le R$이면 $\Phi_k(x - y)$는 $a_n\dfrac{e^{ikr}}{r^{(n-1)/2}}e^{-ik\langle \hat{x}, y \rangle}$과 $r^{-(n+1)/2}$의 상수배만큼만 다르다.
:::

:::hint
원점을 옮길 때에는 $\lVert x + b \rVert - r - \langle \hat{x}, b \rangle$이 $\frac{1}{r}$의 상수배 이하라는 것을 쓴다.
:::

:::proof
$p = \frac{n-1}{2}$로 쓴다. 이 증명에서 $O(r^{-s})$는 $x$의 방향과 상관없는 상수를 $r^{-s}$에 곱한 것 이하라는 뜻이다.

**(1).** 하나뿐이라는 것은 $r \to \infty$일 때 $r^pe^{-ikr}u(r\omega) \to A(\omega)$이므로 분명하다.

$D$와 $u$가 (ii)와 같다고 하자. $\overline{D} \subseteq C(0, R)$인 $R > 0$을 잡는다. $\lVert x \rVert \ge 2R$에서 표현 공식의 (2)에 기본해의 (5)의 (ii)를 넣자. $y \in \partial D$에서
$$
\begin{aligned}
&\Phi_k(x - y) \\
&\ = \frac{a_ne^{ikr}}{r^p}e^{-ik\langle \hat{x}, y \rangle} + O(r^{-p-1}), \\
&\partial_{\nu(y)}\Phi_k(x - y) \\
&\ = -\frac{a_ne^{ikr}}{r^p}\,ik\langle \hat{x}, \nu(y) \rangle e^{-ik\langle \hat{x}, y \rangle} \\
&\qquad + O(r^{-p-1})
\end{aligned}
$$
이고, 오른쪽 둘째 식의 주된 항은 $\dfrac{a_ne^{ikr}}{r^p}\partial_\nu e^{-ik\langle \hat{x}, y \rangle}$이다. $u$와 $\partial_\nu u$는 $\partial D$에서 유계이므로, $A$를 (ii)의 식으로 정하면 $u(x) - \dfrac{e^{ikr}}{r^p}A(\hat{x}) = O(r^{-p-1})$이다.

일반적인 $u$에서는 $R_0 < R_2 < R_1$인 $R_2$를 잡아 $D = B(0, R_2)$로 두거나, (ii)의 끝에 적은 $G$를 $D$로 두면 표현 공식의 (2)의 가정이 성립한다. $\overline{G}$의 여집합은 $\lVert x \rVert > R_0$에 들고 $u$는 그 둘레에서 매끄럽기 때문이다. $A$는 하나뿐이므로 어느 $D$로 계산해도 같다. 이렇게 얻은 부등식은 어떤 $R$에 대하여 $\lVert x \rVert \ge 2R$에서 성립하고, $R_1 \le \lVert x \rVert \le 2R$에서는 $u$와 $A$가 유계이므로 상수를 키우면 $\lVert x \rVert \ge R_1$ 전체에서 성립한다.

(i) $D = B(0, R_2)$로 둔 (ii)의 식에서 $\hat{x}$를 $\mathbb{R}^n$의 점 $w$로 바꾸면 피적분함수는 $(w, y)$의 연속함수이고 $w$에 대하여 몇 번이든 미분한 것도 그렇다. 구면 위의 적분은 평균의 상수배이므로 [[spherical-mean-in-rn|구면 위의 평균]]의 (5)의 (iii)에 의해 이 적분은 $w$의 매끄러운 함수이다.

**(2).** 표현 공식의 (4)에 의해 $\partial_ru = iku + O(r^{-p-1})$이 멀리에서 성립하고, 이것을 (1)과 합치면 첫 부등식이 나온다. $R_1$과 멀리 사이의 닫힌 껍질에서는 두 쪽이 유계이므로 상수를 키운다. (1)에서
$$
\begin{aligned}
&\int_{\lVert x \rVert = r}|u|^2\,d\sigma \\
&\ = r^{n-1}\int_{\mathbb{S}^{n-1}}|u(r\omega)|^2\,d\sigma(\omega) \\
&\ = \int_{\mathbb{S}^{n-1}}|A|^2\,d\sigma + O(r^{-1})
\end{aligned}
$$
이고, 방사 조건의 (4)의 (ii)에 의해 왼쪽의 극한은 유량을 $k$로 나눈 것이다. 유량은 $r$와 상관없다.

**(3), (4).** 이 함수들은 방사 조건의 (2)에 의해 방사하는 해이므로 $r^pe^{-ikr}u(r\omega)$의 극한만 구하면 된다. 기본해에서 온 것은 기본해의 (5)의 (ii)가 준다. $\mathsf{h}_l$에서는 구면 한켈 함수의 (1)의 (iv)에 의해 $re^{-ikr}\mathsf{h}_l(kr) \to \frac{1}{k}(-i)^{l+1}$이다. $\operatorname{Hk}_l$에서는 한켈 함수의 (2)의 (i)에 의해
$$
\begin{aligned}
&\sqrt{r}\,e^{-ikr}\operatorname{Hk}_l(kr) \\
&\quad \to \sqrt{\frac{2}{\pi k}}\,e^{-i(l\pi/2 + \pi/4)}
\end{aligned}
$$
이고 $e^{-il\pi/2} = (-i)^l$이다.

**(5).** $z = x + b$로 쓰자. $\lVert x \rVert > R_0 + \lVert b \rVert$이면 $\lVert z \rVert > R_0$이고, $u_b$는 방정식을 만족한다. $r$가 크면 $\lVert z \rVert \ge \frac{r}{2}$이고 $\lVert \hat{z} - \hat{x} \rVert \le \frac{2\lVert b \rVert}{r}$이다. 표현 공식의 (4)에 의해 $\partial_ju(z) = ik\hat{z}_ju(z) + O(r^{-p-1})$이고 $u(z) = O(r^{-p})$이므로
$$
\begin{aligned}
&\partial_ru_b(x) - iku_b(x) \\
&\ = \sum_{j=1}^{n}\hat{x}_j\,\partial_ju(z) - iku(z) \\
&\ = ik(\langle \hat{x}, \hat{z} \rangle - 1)u(z) + O(r^{-p-1}) \\
&\ = O(r^{-p-1})
\end{aligned}
$$
이다. 방사 조건의 (1)에 의해 $u_b$는 방사한다. 다음으로
$$
\begin{aligned}
&\lVert z \rVert - r \\
&\ = \frac{2\langle x, b \rangle + \lVert b \rVert^2}{\lVert z \rVert + r} \\
&\ = \langle \hat{x}, b \rangle + O(r^{-1})
\end{aligned}
$$
이므로 $e^{ik\lVert z \rVert} = e^{ikr}e^{ik\langle \hat{x}, b \rangle} + O(r^{-1})$이고 $\lVert z \rVert^{-p} = r^{-p} + O(r^{-p-1})$이다. (1)의 (i)에 의해 $|A(\hat{z}) - A(\hat{x})|$는 $\lVert \hat{z} - \hat{x} \rVert$의 상수배 이하이다. 이것들을 $u(z) = e^{ik\lVert z \rVert}\lVert z \rVert^{-p}A(\hat{z}) + O(r^{-p-1})$에 넣으면 $u_b(x) = e^{ikr}r^{-p}e^{ik\langle \hat{x}, b \rangle}A(\hat{x}) + O(r^{-p-1})$이다.
:::

## 예시와 반례

:::example[고르게 맥동하는 공]
$n = 3$이고 반지름이 $a$인 공의 겉면에서 $u = 1$인 방사하는 해 $u(x) = \frac{a}{r}e^{ik(r - a)}$에서는 $A = ae^{-ika}$입니다. 모든 방향에서 같습니다. 오차 항은 이 예에서 $0$입니다. 물체를 떠나는 유량은 (2)에 의해 $k \cdot 4\pi a^2$입니다.
:::

:::example[쌍극자의 방향]
$n = 3$에서 $u = \partial_3\Phi_k$이고 $\hat{x}$와 셋째 축 사이의 각을 $\theta$라 하면 $|A|^2 = \frac{k^2\cos^2\theta}{16\pi^2}$입니다. 옆쪽 $\theta = \frac{\pi}{2}$로는 파동이 가지 않고 축 쪽으로 가장 셉니다. $\int_{\mathbb{S}^2}\cos^2\theta\,d\sigma = \frac{4\pi}{3}$이므로 유량은 $k \cdot \frac{k^2}{12\pi} = \frac{k^3}{12\pi}$입니다. 점원의 유량 $\frac{k}{4\pi}$와 견주면 $\frac{k^2}{3}$배이므로, 부호가 반대인 점원 둘을 붙여 놓은 것은 낮은 진동수에서 소리를 잘 내지 못합니다.
:::

:::example[같은 세기의 점원 둘]
$n = 3$에서 점원을 $\pm\frac{d}{2}e_3$에 하나씩 놓으면 $A = \frac{1}{4\pi}\bigl(e^{-ikd\cos\theta/2} + e^{ikd\cos\theta/2}\bigr) = \frac{1}{2\pi}\cos\bigl(\frac{kd}{2}\cos\theta\bigr)$입니다. 두 점원의 거리가 반 파장이면 $kd = \pi$이고, 축 쪽 $\theta = 0$에서 $A = 0$이고 옆쪽에서 가장 셉니다. 스피커를 줄지어 세워 소리를 한쪽으로 모으는 원리입니다.
:::

:::counterexample[방사하지 않는 해에는 이런 모양이 없다]
$n = 3$에서 $u(x) = \frac{\sin(kr)}{r}$이면 $re^{-ikr}u(x) = \frac{1 - e^{-2ikr}}{2i}$이고 이 값은 $r \to \infty$에서 수렴하지 않습니다. 나가는 파동과 들어오는 파동이 섞여 있으면 방향의 함수 하나로 멀리에서의 모습을 적을 수 없습니다.
:::

:::counterexample[모양에서 거리에 따른 오차를 지울 수는 없다]
$n = 3$에서 $u = \partial_3\Phi_k$는 정확히 $\frac{e^{ikr}}{r}\bigl(1 + \frac{i}{kr}\bigr)\frac{ik\cos\theta}{4\pi}$입니다. 괄호의 둘째 항은 $kr$가 $1$보다 작으면 첫째 항보다 큽니다. 물체 가까이에서 잰 값을 먼 곳에서의 모양으로 여기면 틀립니다.
:::

## 확인 질문

:::check[$A$가 $\mathbb{S}^{n-1}$의 아무 연속함수나 될 수 있나요?]
아닙니다. (1)의 (i)에 의해 $A$는 매끄럽습니다. 물체가 유계이기 때문에 생기는 제약입니다.
:::

:::check[물체를 $b$만큼 옮기면 $A$는 어떻게 바뀌나요?]
옮긴 물체가 내는 파동은 $u(x - b)$이므로 (5)를 $-b$로 써서 $e^{-ik\langle \hat{x}, b \rangle}A(\hat{x})$입니다. $3$차원의 점원을 원점에서 $y$로 옮긴 (3)의 (i)과 맞습니다.
:::
