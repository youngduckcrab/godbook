---
title: 안쪽 샤우더 어림
title_en: Interior Schauder Estimates
aliases: [샤우더 어림, 횔더 공간의 안쪽 정칙성, Schauder estimate, interior Hölder regularity]
kind: theorem
field: partial-differential-equations
msc: ["35B65", "35B45", "35J05"]
level: grad
summary: 공에서 푸아송 방정식의 해의 이계도함수의 크기와 횔더 상수가 더 작은 공에서 해의 크기와 자료의 횔더 상수로 눌린다는 것을 증명한다. 약한 해와 높은 차수의 도함수로 넓히고, 지수가 0 이거나 1 이면 같은 부등식이 성립하지 않는다는 것을 식으로 적은 함수로 보인다.
requires: [open-ball, hoelder-continuous-data-for-the-poisson-equation, newtonian-potential-of-bounded-data, fundamental-solution-of-the-laplacian, interior-estimates-for-harmonic-functions, weyl-lemma, harmonic-function-in-rn, regularity-up-to-the-boundary, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, integral-on-an-open-set, classical-and-weak-solutions, mean-value-theorem, k-times-continuously-differentiable, vector-fields-and-forms, smooth-map-on-a-subset]
proof: full
sources:
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "2.2절의 Two counterexamples, p.34; Theorem 2.14 (p.36), Remark 2.15 (pp.36–37), Corollary 2.16 (pp.37–38), Corollary 2.17 (p.38)"
    checked: original
    note: "출처는 반지름이 1 인 공과 1/2 인 공에서 진술하고, 비교 원리를 쓰는 증명 두 가지를 싣는다. 여기서는 출처가 방법 (1)로 이름만 적은 기본해의 적분 표현으로 증명한다. 반지름을 바꾸는 Remark 2.15 의 덮기 대신 일반의 반지름으로 진술했다. 지수가 정수이면 어림이 깨진다는 것도 출처가 p.34 에서 적는다. (4)의 (i)에서 쓰는 함수는 출처의 첫 반례 (x² − y²) log(x² + y²) 의 로그 안에 작은 수를 더해 매끄럽게 만든 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $B(p, r)$는 [[open-ball|열린 공]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 횔더 연속과 국소적으로 횔더 연속은 [[hoelder-continuous-data-for-the-poisson-equation|횔더 연속인 자료와 푸아송 방정식]]의 것이다. $\partial_\tau$와 $|\tau|$는 [[interior-estimates-for-harmonic-functions|조화함수의 안쪽 어림]]의 것이다. 부호는 $\operatorname{lap} u = f$로 적는다. $-\operatorname{lap} u = f$이면 $f$를 $-f$로 바꾸면 되고 모든 부등식은 그대로이다.

$S \subseteq \mathbb{R}^n$, $g : S \to \mathbb{R}$, $0 < \alpha \le 1$이고 $g$가 $S$에서 지수 $\alpha$로 횔더 연속일 때, 그 상수로 쓸 수 있는 가장 작은 수를 $[g]_{\alpha; S}$로 쓴다. $S$가 공집합이 아니고 $g$가 유계이면 $|g|_S = \sup_S|g|$로 쓴다.

아래에서 $0 < \alpha < 1$이고 $r > 0$, $B_r = B(p, r)$, $B_{2r} = B(p, 2r)$이다.

1. (샤우더 어림) $n$과 $\alpha$만으로 정해지는 실수 $C$가 있어 다음이 성립한다. $u : B_{2r} \to \mathbb{R}$가 유계이고 두 번 연속미분가능하며, $\operatorname{lap} u = f$가 유계이고 $B_{2r}$에서 지수 $\alpha$로 횔더 연속이면, 모든 $i$, $j$에서
   $$
   \begin{aligned}
   &r^2|\partial_i\partial_ju|_{B_r} + r^{2+\alpha}[\partial_i\partial_ju]_{\alpha; B_r} \\
   &\quad \le C\bigl(|u|_{B_{2r}} + r^2|f|_{B_{2r}} + r^{2+\alpha}[f]_{\alpha; B_{2r}}\bigr)
   \end{aligned}
   $$
   이다. 또 $r|\partial_ju|_{B_r} \le C\bigl(|u|_{B_{2r}} + r^2|f|_{B_{2r}}\bigr)$이다.
2. (약한 해) $\Omega \subseteq \mathbb{R}^n$이 유계 열린집합이고 $f : \Omega \to \mathbb{R}$가 유계이며 국소적으로 횔더 연속이라 하자. $u \in \mathbf{L}^2(\Omega)$([[l2-space-of-an-open-set|열린집합의 𝐋² 공간]])가 모든 $\varphi \in C_c^\infty(\Omega)$([[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]])에서
   $$
   \langle u, J_\Omega(\operatorname{lap}\varphi) \rangle = \int_\Omega f\varphi
   $$
   를 만족하면, 두 번 연속미분가능한 $U : \Omega \to \mathbb{R}$가 정확히 하나 있어 $u = J_\Omega U$이고 $\Omega$의 모든 점에서 $\operatorname{lap} U = f$이다.
3. (높은 차수) $k$가 $0$ 이상인 정수라 하자. $n$, $\alpha$, $k$만으로 정해지는 실수 $C$가 있어 다음이 성립한다. $u : B_{2r} \to \mathbb{R}$가 유계이고 두 번 연속미분가능하며, $\operatorname{lap} u = f$가 [[k-times-continuously-differentiable|k번 연속미분가능]]하고 $|\tau| \le k$인 모든 $\partial_\tau f$가 유계이며 $|\tau| = k$인 $\partial_\tau f$가 $B_{2r}$에서 지수 $\alpha$로 횔더 연속이라 하자. 그러면 $u$는 $k + 2$번 연속미분가능하고
   $$
   \begin{aligned}
   N = |u|_{B_{2r}} &+ \sum_{|\tau| \le k}r^{2+|\tau|}|\partial_\tau f|_{B_{2r}} \\
   &+ \sum_{|\tau| = k}r^{k+2+\alpha}[\partial_\tau f]_{\alpha; B_{2r}}
   \end{aligned}
   $$
   로 둘 때, $|\tau| \le k + 2$이면 $r^{|\tau|}|\partial_\tau u|_{B_r} \le CN$이고 $|\tau| = k + 2$이면 $r^{k+2+\alpha}[\partial_\tau u]_{\alpha; B_r} \le CN$이다.
4. (지수가 $0$이나 $1$이면) $n \ge 2$라 하자.
   - (i) 모든 매끄러운 유계 함수 $u : B(0, 2) \to \mathbb{R}$ 가운데 $\operatorname{lap} u$가 유계인 것에서
     $$
     \begin{aligned}
     &|\partial_1\partial_1u|_{B(0,1)} \\
     &\quad \le C\bigl(|u|_{B(0,2)} + |\operatorname{lap} u|_{B(0,2)}\bigr)
     \end{aligned}
     $$
     인 실수 $C$는 없다.
   - (ii) (1)의 부등식은 $\alpha = 1$일 때 어떤 $C$로도 성립하지 않는다.
:::

:::english
Let $0 < \alpha < 1$, $r > 0$, $B_r = B(p, r)$, $B_{2r} = B(p, 2r) \subset \mathbb{R}^n$. Write $[g]_{\alpha; S}$ for the least Hölder constant of $g$ on $S$ and $|g|_S = \sup_S|g|$.

1. There is $C = C(n, \alpha)$ such that if $u$ is bounded and twice continuously differentiable in $B_{2r}$ and $\operatorname{lap} u = f$ is bounded and Hölder continuous with exponent $\alpha$ there, then $r^2|\partial_i\partial_ju|_{B_r} + r^{2+\alpha}[\partial_i\partial_ju]_{\alpha; B_r} \le C(|u|_{B_{2r}} + r^2|f|_{B_{2r}} + r^{2+\alpha}[f]_{\alpha; B_{2r}})$, and $r|\partial_ju|_{B_r} \le C(|u|_{B_{2r}} + r^2|f|_{B_{2r}})$.
2. Let $\Omega$ be a bounded open set and let $f$ be bounded and locally Hölder continuous in $\Omega$. If $u \in \mathbf{L}^2(\Omega)$ satisfies $\langle u, J_\Omega(\operatorname{lap}\varphi) \rangle = \int_\Omega f\varphi$ for all $\varphi \in C_c^\infty(\Omega)$, then $u = J_\Omega U$ for exactly one twice continuously differentiable $U$, and $\operatorname{lap} U = f$ everywhere in $\Omega$.
3. If in addition $f$ is $k$ times continuously differentiable with bounded derivatives up to order $k$, those of order $k$ being Hölder continuous with exponent $\alpha$, then $u$ is $k + 2$ times continuously differentiable, and $r^{|\tau|}|\partial_\tau u|_{B_r}$ for $|\tau| \le k + 2$ and $r^{k+2+\alpha}[\partial_\tau u]_{\alpha; B_r}$ for $|\tau| = k + 2$ are at most $C(n, \alpha, k)N$, where $N = |u|_{B_{2r}} + \sum_{|\tau| \le k}r^{2+|\tau|}|\partial_\tau f|_{B_{2r}} + \sum_{|\tau| = k}r^{k+2+\alpha}[\partial_\tau f]_{\alpha; B_{2r}}$.
4. Let $n \ge 2$. No constant $C$ satisfies $|\partial_1\partial_1u|_{B(0,1)} \le C(|u|_{B(0,2)} + |\operatorname{lap} u|_{B(0,2)})$ for all bounded smooth $u$ on $B(0, 2)$ with bounded Laplacian, and the estimate in (1) fails for $\alpha = 1$.
:::

## 직관

$\operatorname{lap} u$는 이계도함수 가운데 $n$개의 합일 뿐입니다. 그 합 하나의 크기만 알고 $\partial_1\partial_2u$ 같은 낱낱의 이계도함수를 누를 수 있을까요? 한 점에서는 합이 $0$이어도 각 항은 얼마든지 클 수 있습니다. 그러나 공 전체에서 $u$의 크기를 알고 $f$를 횔더 상수까지 재면, 더 작은 공에서는 낱낱의 이계도함수가 눌립니다. 자료가 지수 $\alpha$로 고르게 변하면 해의 모든 이계도함수도 지수 $\alpha$로 고르게 변합니다.

해를 둘로 나누면 까닭이 보입니다. $f$의 뉴턴 퍼텐셜은 $f$를 그대로 물려받고, 나머지는 조화함수입니다. 조화함수는 작은 공에서 자기 크기만으로 모든 도함수가 눌립니다. 그래서 오른쪽에 $u$의 크기가 꼭 있어야 합니다. 조화함수에는 $f$가 아무 정보도 주지 않기 때문입니다.

$r$의 거듭제곱은 단위를 맞추는 것입니다. 길이의 단위를 바꾸어도 부등식의 모양이 그대로이므로 상수가 공의 크기에 따르지 않습니다.

## 증명

:::idea
$B_{2r}$ 위의 $f$의 뉴턴 퍼텐셜에서 중심의 값을 뺀 것을 $v$라 하면 $u - v$는 조화입니다. $v$의 이계도함수는 앞 단원의 어림이, $u - v$의 도함수는 조화함수의 안쪽 어림이 누릅니다. (3)은 $\partial_ju$에 대한 귀납법입니다.
:::

:::hint
$n = 2$에서는 기본해에 로그가 있어 뉴턴 퍼텐셜의 크기가 $r^2|f|$의 상수배로 눌리지 않습니다. 퍼텐셜에서 상수를 빼면 어떻게 될까요?
:::

:::hint
(4)에서는 이차의 조화다항식 $x_1^2 - x_2^2$에 $0$에서 천천히 커지는 함수를 곱해 보세요. 로그의 도함수는 $1/r$만큼, 이계도함수는 $1/r^2$만큼 커집니다.
:::

:::proof
**1의 증명.** $M = |f|_{B_{2r}}$, $H = [f]_{\alpha; B_{2r}}$, $m = |u|_{B_{2r}}$라 하자. $\operatorname{New} f$를 $\Omega = B_{2r}$, $R = 2r$에 대한 [[newtonian-potential-of-bounded-data|유계인 자료의 뉴턴 퍼텐셜]]이라 하고 $v = \operatorname{New} f - \operatorname{New} f(p)$로 둔다. 그 항목의 (1)에 의해 $\lVert \operatorname{grad} v \rVert \le 4Mr$이고 $v(p) = 0$이므로 $B_{2r}$에서 $|v| \le 8Mr^2$이다. 횔더 연속인 자료와 푸아송 방정식의 (1)을 $B = B_{2r}$에 쓰면 $v$는 두 번 연속미분가능하고 $\operatorname{lap} v = f$이다. 그 (2)를 $q = p$, $\rho = r$로 쓰면 $B_r$에서
$$
\begin{aligned}
r^2|\partial_i\partial_jv| &\le \frac{n-1}{\alpha}r^{2+\alpha}H \\
&\quad + \bigl(1 + (n-1)\ln 4\bigr)r^2M, \\
r^{2+\alpha}[\partial_i\partial_jv]_{\alpha; B_r} &\le C_n\Bigl(\frac{r^{2+\alpha}H}{\alpha(1-\alpha)} + r^2M\Bigr)
\end{aligned}
$$
이다.

$h = u - v$는 $B_{2r}$에서 [[harmonic-function-in-rn|조화]]이고 $|h| \le \beta = m + 8Mr^2$이다. $x \in B_r$이면 $B(x, r) \subseteq B_{2r}$이므로 조화함수의 안쪽 어림의 (4)에 의해, $n$만으로 정해지는 $K$가 있어 $1 \le |\tau| \le 3$인 모든 $\tau$에서 $r^{|\tau|}|\partial_\tau h(x)| \le K\beta$이다. $B_r$은 볼록이므로 [[mean-value-theorem|평균값 정리]]에 의해 $x, z \in B_r$에서
$$
\begin{aligned}
&|\partial_i\partial_jh(x) - \partial_i\partial_jh(z)| \\
&\quad \le \sqrt{n}K\beta r^{-3}\lVert x - z \rVert \\
&\quad \le 2\sqrt{n}K\beta r^{-2-\alpha}\lVert x - z \rVert^\alpha
\end{aligned}
$$
이다. 마지막 줄에서 $\lVert x - z \rVert^{1-\alpha} \le (2r)^{1-\alpha} \le 2r^{1-\alpha}$을 썼다. $u = v + h$이므로 두 어림을 더하면 첫째 부등식이 나온다. 둘째 부등식은 $r|\partial_jv| \le 4Mr^2$과 $r|\partial_jh| \le K\beta$에서 나온다.

**2의 증명.** $\operatorname{New} f$를 $\Omega$에 대한 것이라 하자. 유계인 자료의 뉴턴 퍼텐셜의 (6)에 의해 모든 $\varphi \in C_c^\infty(\Omega)$에서 $\langle u - J_\Omega\operatorname{New} f, J_\Omega(\operatorname{lap}\varphi) \rangle = 0$이므로, [[weyl-lemma|바일의 보조정리]]의 (3)에 의해 $u - J_\Omega\operatorname{New} f = J_\Omega h$인 조화함수 $h$가 있다. $U = \operatorname{New} f + h$라 하면 횔더 연속인 자료와 푸아송 방정식의 (4)에 의해 $U$는 두 번 연속미분가능하고 $\operatorname{lap} U = f$이다. 연속함수는 자기가 주는 원소로 정해지므로 $U$는 하나뿐이다.

**3의 증명.** $x \in B(0, 2)$에서의 값이 $u(p + rx)$인 함수로 바꾸면 $f$는 $r^2f(p + rx)$로, $\partial_\tau u$는 $r^{|\tau|}\partial_\tau u(p + rx)$로 바뀌고 횔더 상수에는 $r^\alpha$이 곱해진다. 그러므로 $p = 0$, $r = 1$이라 해도 된다. 다음을 $k$에 관한 귀납법으로 보인다.

$(P_k)$ $0 < s < t$이면 $n$, $\alpha$, $k$, $s$, $t$만으로 정해지는 $C$가 있어, $B_{2r}$ 대신 $B(0, t)$에서 (3)의 가정을 만족하는 모든 $u$에 대하여 $B_r$ 대신 $B(0, s)$에서 $r = 1$인 (3)의 결론이 성립한다.

$k = 0$이라 하자. $d = (t - s)/2$로 두고 $x \in B(0, s)$마다 (1)을 $B(x, d)$와 $B(x, 2d) \subseteq B(0, t)$에 쓴다. 중심에서의 값을 보면 $B(0, s)$에서 $|u|$, $|\partial_ju|$, $|\partial_i\partial_ju|$가 모두 $N$의 상수배 이하이다. $x, z \in B(0, s)$이고 $\lVert x - z \rVert < d$이면 $B(x, d)$에서의 횔더 어림을 쓰고, $\lVert x - z \rVert \ge d$이면 $|\partial_i\partial_ju(x) - \partial_i\partial_ju(z)|$가 $2d^{-\alpha}\lVert x - z \rVert^\alpha$과 $|\partial_i\partial_ju|_{B(0,s)}$의 곱 이하라는 것을 쓴다.

$(P_k)$가 성립한다고 하고 $u$가 $B(0, t)$에서 $k + 1$일 때의 가정을 만족한다고 하자. $s < s' < t$인 $s'$을 잡는다. $\partial_\tau f$($|\tau| \le k$)는 도함수가 유계이므로 지수 $1$로, 따라서 지수 $\alpha$로 횔더 연속이고 그 상수는 $N$의 상수배 이하이다. 그러므로 $(P_0)$에 의해 $B(0, s')$에서 $|\partial_ju|$는 $N$의 상수배 이하이다. $\varphi \in C_c^\infty(B(0, s'))$이면 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)를 되풀이하여
$$
\begin{aligned}
\int(\partial_ju)\operatorname{lap}\varphi &= -\int u\operatorname{lap}(\partial_j\varphi) \\
&= -\int f\,\partial_j\varphi = \int(\partial_jf)\varphi
\end{aligned}
$$
이다. $\partial_jf$는 국소적으로 횔더 연속이므로 (2)에 의해 연속함수 $\partial_ju$는 $B(0, s')$에서 두 번 연속미분가능하고 $\operatorname{lap}(\partial_ju) = \partial_jf$이다. $(P_k)$를 $B(0, s)$와 $B(0, s')$에서 $\partial_ju$와 $\partial_jf$에 쓰면 모든 $j$에서 $\partial_ju$가 $k + 2$번 연속미분가능하고 그 어림이 성립한다. $|u| \le N$과 합치면 $(P_{k+1})$이 나온다. $s = 1$, $t = 2$로 두면 (3)이다.

**4의 증명.** $\varepsilon \in (0, 1]$이고 $q$가 $d$차 동차 조화다항식이라 하자. $r = \lVert x \rVert$, $\psi = \ln(r^2 + \varepsilon^2)$, $u_\varepsilon = q\psi$로 두면 $u_\varepsilon$은 $\mathbb{R}^n$에서 [[smooth-map-on-a-subset|매끄럽다]]. $\sum_jx_j\partial_jq = dq$이므로
$$
\begin{aligned}
\operatorname{lap} u_\varepsilon &= 2\langle \operatorname{grad} q, \operatorname{grad}\psi \rangle + q\operatorname{lap}\psi \\
&= q\Bigl(\frac{4d + 2n}{r^2 + \varepsilon^2} - \frac{4r^2}{(r^2 + \varepsilon^2)^2}\Bigr)
\end{aligned}
$$
이다.

(i) $q = x_1^2 - x_2^2$이면 $d = 2$이고 $|q| \le r^2$이므로 $|\operatorname{lap} u_\varepsilon| \le 2n + 12$이다. $B(0, 2)$에서 $r^2|\ln(r^2 + \varepsilon^2)|$은 $\varepsilon$에 상관없는 수 이하이다. 실제로 $r^2 + \varepsilon^2 \ge 1$이면 $4\ln 5$ 이하이고, 아니면 $r^2|\ln r^2| \le 1$ 이하이다. 그런데 $\partial_1\partial_1u_\varepsilon(0) = 2\ln\varepsilon^2$은 $\varepsilon \to 0$일 때 유계가 아니다.

(ii) $q = x_1^3 - 3x_1x_2^2$이면 $d = 3$이고 $|q| \le 4r^3$, $\lVert \operatorname{grad} q \rVert \le C_1r^2$이다. 위의 식을 한 번 미분하면 각 항은 $r^2(r^2 + \varepsilon^2)^{-1}$의 상수배 이하이므로, $\operatorname{lap} u_\varepsilon$의 기울기는 $\varepsilon$에 상관없이 유계이고 $B(0, 2)$에서 $[\operatorname{lap} u_\varepsilon]_{1}$도 그렇다. $|u_\varepsilon|$과 $|\operatorname{lap} u_\varepsilon|$도 (i)에서처럼 그렇다. 그런데 $\partial_1\partial_1\partial_1u_\varepsilon(0) = 6\ln\varepsilon^2$이고 그 절댓값은 $[\partial_1\partial_1u_\varepsilon]_{1; B(0,1)}$ 이하이므로, $\alpha = 1$인 부등식은 어떤 $C$로도 성립하지 않는다. 다른 반지름과 중심에서도 (3)의 증명처럼 옮기면 같다.
:::

## 예시와 반례

:::example[반지름의 거듭제곱 읽기]
$u(x) = \lVert x - p \rVert^2$이면 $f = 2n$이고 $[f]_{\alpha; B_{2r}} = 0$입니다. $r^2|\partial_1\partial_1u| = 2r^2$이고 오른쪽의 괄호는 $4r^2 + 2nr^2$입니다. 두 쪽이 $r$의 같은 거듭제곱으로 변하므로 어느 반지름에서도 같은 $C$로 충분합니다.
:::

:::example[해의 크기를 뺄 수 없다]
$u(x) = t(x_1^2 - x_2^2)$이면 모든 실수 $t$에서 $f = 0$입니다. $\partial_1\partial_1u = 2t$는 얼마든지 커질 수 있으므로 오른쪽에서 $|u|_{B_{2r}}$를 빼면 거짓입니다. 경계값까지 정하면 해가 하나로 정해지므로, 그때는 최대 원리로 $|u|$를 자료의 크기로 누른 뒤에 이 정리를 씁니다.
:::

:::counterexample[작은 공을 큰 공으로 바꿀 수 없다]
왼쪽의 $B_r$을 $B_{2r}$로 바꾸면 거짓입니다. 평면에서 복소수 $z = x_1 + ix_2$의 거듭제곱의 실수부 $u_m = \operatorname{Re}(z^m)$은 조화이고 $B(0, 2)$에서 $|u_m| \le 2^m$입니다. $m \ge 2$이면 $|\partial_1\partial_1u_m| = m(m-1)|\operatorname{Re}(z^{m-2})|$의 상한은 $B(0, 2)$에서 $m(m-1)2^{m-2}$이므로, $|u_m|$의 상한과의 비가 $m$과 함께 한없이 커집니다. $B(0, 1)$에서는 이 상한이 $m(m-1)$이고 비가 $m(m-1)2^{-m}$이므로 유계입니다.
:::

## 확인 질문

:::check[f 가 연속이기만 할 때 얻을 수 있는 것은 무엇인가?]
이계도함수가 없을 수도 있습니다([[hoelder-continuous-data-for-the-poisson-equation|횔더 연속인 자료와 푸아송 방정식]]의 (3)). (4)의 (i)은 해가 매끄러울 때에도 이계도함수의 크기가 자료의 크기로 눌리지 않는다는 것입니다. 일계도함수는 (1)의 마지막 부등식으로 눌립니다.
:::

:::check[앞의 정칙성 정리와 무엇이 다른가?]
[[regularity-up-to-the-boundary|경계까지의 정칙성]]은 제곱의 적분으로 도함수를 재고 경계까지 말합니다. 이 항목은 점마다의 크기와 횔더 상수로 재고 영역의 안쪽만 말합니다. 대신 자료가 한 번도 미분가능하지 않아도 이계도함수가 연속이라는 것을 줍니다.
:::
