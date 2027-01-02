---
title: 먼 곳 모양의 상반성
title_en: Reciprocity of the Far Field
aliases: [산란 진폭의 상반성, 음향 상반성, reciprocity relation, acoustic reciprocity, reciprocity principle for scattering]
kind: theorem
field: partial-differential-equations
msc: ["35P25", "76Q05"]
level: grad
summary: 물체나 매질에 평면파를 비추는 방향과 산란파를 재는 방향을 서로 바꾸고 둘 다 뒤집으면 산란 진폭이 같다는 것을 증명한다. 한 점의 음원과 한 점의 수신기를 바꾸어도 산란파의 값이 같다.
requires: [scattering-amplitude-and-cross-sections, exterior-problems-on-a-truncated-domain, combined-field-integral-equation, fundamental-solution-of-the-helmholtz-equation, far-field-pattern, radiation-condition, divergence-theorem-on-smooth-domains, boundary-trace-on-smooth-domains, helmholtz-representation-formula, smooth-bump-functions]
proof: full
sources:
  - ref: hyvonen-schatzle-inverse-born-scattering
    loc: "3.1절 주의 3.1의 (ii) p.7"
    checked: original
    note: "평면의 보른 근사의 자료에서 (1)과 같은 꼴의 등식을 상반 관계라 부르고 잡음을 거르는 데 쓴다. 예시 '잰 값을 걸러 내기'는 이것과 같은 발상이다. 정확한 진폭에 대한 여기의 증명은 이 사이트에서 썼다."
  - ref: liu-sun-zhang-generalized-rellich
    loc: "3절 식 (3.20) p.8"
    checked: original
    note: "평면의 물체 안쪽 문제에서 한 점에서 나온 파동의 산란파가 두 점을 바꾸어도 같다는 등식을 증명 없이 적는다. (3)은 같은 꼴의 등식을 공간의 바깥 문제에서 말한 것이고, 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인을 거쳤다. 증명의 부호와 상수, 예시의 값을 다시 계산했다."
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이고 $k > 0$이다. 물체와 매질, $E$, $\nu$, $\beta$, $q$, $R_*$, 평면파 $\mathsf{p}_d(x) = e^{ik\langle x, d \rangle}$, 산란 진폭 $A(\hat{x}, d)$는 [[scattering-amplitude-and-cross-sections|산란 진폭과 산란 단면적]]의 것이다. 벽은 부드러운 벽이거나 임피던스 벽(단단한 벽을 품는다)이고, $\beta$와 $q$는 복소수값이어도 된다. 다음이 성립한다.

1. (**상반 관계**) 물체에서 모든 $\hat{x}, d \in \mathbb{S}^2$에 대하여
   $$
   A(\hat{x}, d) = A(-d, -\hat{x})
   $$
   이다. 매질에서는, $d$와 $-\hat{x}$에 대한 전체 파동이 있으면 그것을 어떻게 고르든 같은 등식이 성립한다.
2. (**점대칭인 물체**) $D = -D$이고 $\beta(-y) = \beta(y)$이면, 또는 매질에서 $q(-y) = q(y)$이고 모든 방향에 전체 파동이 있으면
   $$
   A(\hat{x}, d) = A(-\hat{x}, -d) = A(d, \hat{x})
   $$
   이다.
3. (**음원과 수신기를 바꾸기**) 물체라 하고 $x, y \in E$, $x \ne y$라 하자. $\Phi_k$는 [[fundamental-solution-of-the-helmholtz-equation|헬름홀츠 방정식의 기본해]]이고, $u^i(z) = \Phi_k(z - y)$일 때의 산란파를 $u^s(z; y)$로 쓴다. 그러면
   $$
   u^s(x; y) = u^s(y; x)
   $$
   이다. $\Phi_k(x - y) = \Phi_k(y - x)$이므로 전체 파동의 값도 같다.
:::

:::english
The space dimension is $3$ and $k > 0$. Obstacles and media, $E$, $\nu$, $\beta$, $q$, $R_*$, the plane waves $\mathsf{p}_d(x) = e^{ik\langle x, d \rangle}$ and the scattering amplitude $A(\hat{x}, d)$ are those of the item on the scattering amplitude and cross sections. The wall is a soft wall or an impedance wall (hard walls included), and $\beta$ and $q$ may be complex-valued. The following hold.

1. (**Reciprocity relation**) For an obstacle and all $\hat{x}, d \in \mathbb{S}^2$
   $$
   A(\hat{x}, d) = A(-d, -\hat{x}) .
   $$
   For a medium the same equality holds for every choice of total waves for $d$ and for $-\hat{x}$, if they exist.
2. (**Centrally symmetric scatterers**) If $D = -D$ and $\beta(-y) = \beta(y)$, or, for a medium, if $q(-y) = q(y)$ and there are total waves for all directions, then
   $$
   A(\hat{x}, d) = A(-\hat{x}, -d) = A(d, \hat{x}) .
   $$
3. (**Exchanging source and receiver**) Consider an obstacle and let $x, y \in E$, $x \ne y$. Let $\Phi_k$ be the fundamental solution of the Helmholtz equation, and let $u^s(z; y)$ be the scattered wave for $u^i(z) = \Phi_k(z - y)$. Then
   $$
   u^s(x; y) = u^s(y; x) .
   $$
   Since $\Phi_k(x - y) = \Phi_k(y - x)$, the values of the total waves agree as well.
:::

## 직관

길모퉁이에서 내가 상대의 말소리를 들을 수 있으면 상대도 같은 크기로 내 말소리를 들을 수 있습니다. 모퉁이가 아무리 복잡하게 생겼어도 그렇습니다. 물체가 대칭이라서가 아니라 방정식이 대칭이기 때문입니다.

$A(\hat{x}, d)$는 $d$ 방향으로 나아가는 파동을 비추고 $\hat{x}$ 쪽 멀리에서 들은 값입니다. 말하는 사람은 $-d$ 쪽 멀리에 있고 듣는 사람은 $\hat{x}$ 쪽 멀리에 있습니다. 둘이 자리를 바꾸면 말하는 사람이 $\hat{x}$ 쪽에 있으므로 파동은 $-\hat{x}$ 방향으로 나아가고, 듣는 쪽은 $-d$입니다. 그래서 $A(-d, -\hat{x})$가 됩니다. 두 방향을 바꾸기만 하는 것이 아니라 부호도 뒤집는다는 점을 놓치기 쉽습니다.

에너지가 보존되어야 성립하는 것은 아닙니다. 벽이나 매질이 소리를 삼켜도 가는 길과 오는 길에서 똑같이 삼킵니다. 증명에서 켤레를 쓰지 않는다는 점이 이것에 해당합니다.

## 증명

:::idea
두 해 $f$, $g$에 대한 구면 위의 적분 $\int(f\partial_rg - g\partial_rf)\,d\sigma$를 본다. 두 전체 파동에서도, 두 평면파에서도, 두 산란파에서도 $0$이다. 섞인 두 항만 남는데 그것이 진폭이다.
:::

:::hint[1]
전체 파동의 약한 식에서 시험함수를 다른 전체 파동의 켤레로 잡으면, 왼쪽이 두 파동에 대하여 대칭이다.
:::

:::hint[2]
평면파 $\mathsf{p}_{-\hat{x}}$와 산란파의 적분은 $4\pi A(\hat{x})$이다. (3)에서는 평면파 대신 기본해를 쓰고, 한 점의 둘레를 잘라 낸 함수를 시험함수로 쓴다.
:::

:::proof
$R > R_*$이고 $f$, $g$가 $S_R$의 둘레에서 매끄러울 때
$$
\begin{aligned}
&I_R(f, g) \\
&\quad = \int_{S_R}(f\,\partial_rg - g\,\partial_rf)\,d\sigma
\end{aligned}
$$
로 쓴다. 쌍선형이고 $I_R(g, f) = -I_R(f, g)$이다.

**준비.** $f$와 $g$가 $r > R_*$에서 방사하는 해이면 $I_R(f, g) = 0$이다. [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]에 의해 $I_R(f, g)$는 $R$와 상관없고
$$
\begin{aligned}
&f\,\partial_rg - g\,\partial_rf \\
&\ = f(\partial_rg - ikg) - g(\partial_rf - ikf)
\end{aligned}
$$
이다. 괄호의 제곱적분은 $R \to \infty$일 때 $0$으로 가고 $\int_{S_R}|f|^2\,d\sigma$는 유계이므로([[radiation-condition|방사 조건]]의 (4)의 (ii)) 코시–슈바르츠 부등식에서 나온다.

또 $f$가 $r > R_*$에서 방사하는 해이고 그 [[far-field-pattern|먼 곳에서의 모양]]이 $A_f$이면 그 항목의 (1)의 (ii)를 $B(0, R)$에 써서
$$
I_R(f, \mathsf{p}_{-\hat{x}}) = 4\pi A_f(\hat{x}) \quad (*)
$$
를 얻는다. $\mathsf{p}_{-\hat{x}}(y) = e^{-ik\langle \hat{x}, y \rangle}$이기 때문이다.

**1의 증명.** $d_1, d_2 \in \mathbb{S}^2$이고 $u_j = \mathsf{p}_{d_j} + u_j^s$가 $d_j$에 대한 전체 파동이라 하자. 산란 진폭과 산란 단면적의 (5)에서 $u = u_1$, $v = \overline{u_2}$로 둔다. $V_R$은 켤레에 대하여 닫혀 있다. 물체에서 왼쪽은
$$
\begin{aligned}
&\int_{\Omega_R}\bigl(\mathsf{D}u_1 \cdot \mathsf{D}u_2 - k^2u_1u_2\bigr) \\
&\quad - ik\int_{\partial D}\beta\,t_1t_2\,d\sigma
\end{aligned}
$$
이다. 여기서 곱의 적분은 $\langle w_1, \overline{w_2} \rangle$를 적은 것이다. 매질에서는 $\int_{B(0, R)}(\operatorname{grad} u_1 \cdot \operatorname{grad} u_2 - k^2qu_1u_2)$이다. 어느 것이나 $u_1$과 $u_2$를 바꾸어도 같으므로 오른쪽도 그렇고, $I_R(u_1, u_2) = 0$이다.

$B(0, R)$에서 그린 항등식을 쓰면 $I_R(\mathsf{p}_{d_1}, \mathsf{p}_{d_2}) = 0$이고, 준비에서 $I_R(u_1^s, u_2^s) = 0$이다. 그러므로
$$
\begin{aligned}
0 &= I_R(u_1, u_2) \\
&= I_R(u_1^s, \mathsf{p}_{d_2}) - I_R(u_2^s, \mathsf{p}_{d_1}) \\
&= 4\pi A(-d_2, d_1) - 4\pi A(-d_1, d_2)
\end{aligned}
$$
이다. $d_1 = d$, $d_2 = -\hat{x}$로 둔다.

**2의 증명.** 산란 진폭과 산란 단면적의 (3)의 (ii)를 $P = -I$에 쓴다($I$는 단위행렬). 옮긴 물체와 매질이 본래의 것과 같으므로, 물체에서는 $A(\hat{x}, d) = A(-\hat{x}, -d)$이다. 매질에서는 옮긴 전체 파동이 본래 주어진 것과 다를 수 있다. 그러나 (1)에서 $A(\hat{x}, d)$는 $-\hat{x}$에 대하여 고정한 전체 파동 하나의 값 $A(-d, -\hat{x})$와 같으므로, $d$에 대한 전체 파동을 어떻게 고르든 같다. 따라서 매질에서도 같은 등식이 성립한다. 여기에 (1)을 쓰면 $A(-\hat{x}, -d) = A(d, \hat{x})$이다.

**3의 증명.** $p(z) = \Phi_k(z - y)$, $p'(z) = \Phi_k(z - x)$, $v = u^s(\cdot; y)$, $v' = u^s(\cdot; x)$로 쓰자. $p$와 $p'$은 $\overline{D}$를 품는 열린집합에서 매끄러운 해이므로 $D$에서 그린 항등식을 쓰면
$$
\int_{\partial D}(p'\,\partial_\nu p - p\,\partial_\nu p')\,d\sigma = 0 \quad (**)
$$
이다. $R$를 $R_*$, $\lVert x \rVert$, $\lVert y \rVert$보다 크게 잡는다.

(부드러운 벽) [[combined-field-integral-equation|결합 적분방정식과 바깥 디리클레 문제]]의 (5)에 의해 $v$와 $v'$의 편도함수는 $\overline{E}$까지 연속으로 늘어난다. $\partial D$에서 $v = -p$, $v' = -p'$이므로 [[helmholtz-representation-formula|헬름홀츠 방정식의 표현 공식]]의 (2)에서
$$
\begin{aligned}
v(x) &= \int_{\partial D}(v\,\partial_\nu p' - p'\,\partial_\nu v)\,d\sigma \\
&= \int_{\partial D}(v'\,\partial_\nu v - p\,\partial_\nu p')\,d\sigma
\end{aligned}
$$
이고, 같은 방법으로 $v'(y)$는 $\int_{\partial D}(v\,\partial_\nu v' - p'\,\partial_\nu p)\,d\sigma$이다. $\Omega_R$에서 쓴 그린 항등식과 $I_R(v, v') = 0$에서 $\int_{\partial D}(v'\partial_\nu v - v\,\partial_\nu v')\,d\sigma = 0$이므로, 두 값의 차는 $(**)$의 왼쪽이고 $0$이다.

(임피던스 벽) $t = \operatorname{Trc}_Dv$, $t' = \operatorname{Trc}_Dv'$이라 하고 $\ell = \partial_\nu p + ik\beta p$, $\ell' = \partial_\nu p' + ik\beta p'$으로 쓰자. 산란파의 정의에서 모든 $w \in V_R$에 대하여 $a_R(v, w) = \langle \ell, \operatorname{Trc}_Dw \rangle$이고 $v'$과 $\ell'$에서도 같다. [[exterior-problems-on-a-truncated-domain|바깥 문제를 유계 영역의 문제로]]의 (1)의 (iii)에서 $a_R(v, \overline{v'}) = a_R(v', \overline{v})$이므로
$$
\int_{\partial D}\ell\,t'\,d\sigma = \int_{\partial D}\ell'\,t\,d\sigma
$$
이다. 이제
$$
v(x) = \int_{\partial D}(\ell'\,t + \ell\,p')\,d\sigma \quad ({*}{*}{*})
$$
임을 보이자. 그러면 $v'(y)$도 $x$와 $y$를 바꾼 식이고, 두 값의 차는 $\int_{\partial D}(\ell\,p' - \ell'\,p)\,d\sigma$이다. $\beta$의 항은 지워지므로 이것은 $(**)$의 왼쪽이고 $0$이다.

$\varepsilon > 0$을 $C(x, \varepsilon) \subset \Omega_R$이게 잡고, $\partial D$의 둘레에서 $1$이고 $S_R$의 둘레와 $B(x, \varepsilon)$의 둘레에서 $0$인 매끄러운 $\chi : \mathbb{R}^3 \to [0, 1]$을 잡는다([[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]). $g = \chi p'$은 $\overline{\Omega_R}$에서 매끄럽고 $a_R(v, \overline{g}) = \int_{\partial D}\ell\,p'\,d\sigma$이다. [[boundary-trace-on-smooth-domains|경계 자취]]의 (3)에 의해 $a_R(v, \overline{g})$는
$$
\begin{aligned}
&-\int_{\Omega_R}v\,(\operatorname{lap} g + k^2g) \\
&\quad - \int_{\partial D}\ell'\,t\,d\sigma
\end{aligned}
$$
와 같다. 그러므로 $({*}{*}{*})$의 오른쪽은 $-\int_{\Omega_R}v(\operatorname{lap} g + k^2g)$이다. $x$ 밖에서 $\operatorname{lap} p' + k^2p' = 0$이므로 $\Omega_R - C(x, \varepsilon)$에서 $-(\operatorname{lap} g + k^2g) = \operatorname{lap} g_1 + k^2g_1$이고, 여기서 $g_1 = (1 - \chi)p'$은 $\partial D$의 둘레에서 $0$이다. $v$는 $E$에서 매끄러운 해이므로 그린 항등식을 쓰면 그 값은
$$
\begin{aligned}
&I_R(v, p') \\
&\ - \int_{\lVert z - x \rVert = \varepsilon}(v\,\partial_np' - p'\,\partial_nv)\,d\sigma
\end{aligned}
$$
이다. $\partial_n$은 공 $B(x, \varepsilon)$의 바깥쪽 미분이다. $v$와 $p'$은 $r$가 큰 곳에서 방사하는 해이므로 첫 항은 $0$이다. 둘째 항의 구면에서
$$
\begin{aligned}
p' &= \frac{e^{ik\varepsilon}}{4\pi\varepsilon}, \\
\partial_np' &= \Bigl(ik - \frac1\varepsilon\Bigr)\frac{e^{ik\varepsilon}}{4\pi\varepsilon}
\end{aligned}
$$
이고 넓이는 $4\pi\varepsilon^2$이므로 $\varepsilon \to 0$일 때 둘째 항의 적분은 $-v(x)$로 간다. 왼쪽은 $\varepsilon$과 상관없으므로 $({*}{*}{*})$가 나온다.
:::

## 예시와 반례

:::example[공에서는 저절로 성립한다]
공의 진폭은 두 방향의 사잇각만의 함수입니다. $\langle -d, -\hat{x} \rangle = \langle \hat{x}, d \rangle$이므로 (1)은 더 말할 것이 없습니다. 상반성이 새로운 것을 말해 주는 것은 공보다 대칭이 적은 물체입니다.
:::

:::example[잰 값을 걸러 내기]
대칭이 없는 물체의 진폭을 방향의 짝마다 재었다고 합시다. $(\hat{x}, d)$에서 잰 값과 $(-d, -\hat{x})$에서 잰 값은 참값이 같으므로, 두 값의 차는 모두 측정의 오차입니다. 둘의 평균을 쓰면 서로 상관없는 잡음이 줄어듭니다. 재어야 하는 방향의 짝도 절반이면 됩니다.
:::

:::counterexample[부호를 뒤집지 않으면 틀린다]
$A(\hat{x}, d) = A(d, \hat{x})$는 일반으로 거짓입니다. 공 $B(0, a)$를 $b$만큼 옮긴 물체의 진폭은 $e^{ik\langle b, d - \hat{x} \rangle}f(\langle \hat{x}, d \rangle)$의 꼴입니다. 두 방향을 바꾸기만 하면 지수의 부호가 바뀝니다. $f \ne 0$인 방향의 짝에서 $2k\langle b, d - \hat{x} \rangle$가 $2\pi$의 정수배가 아니면 두 값은 다릅니다. $(-d, -\hat{x})$로 바꾸면 $-\hat{x} - (-d) = d - \hat{x}$이므로 지수가 그대로입니다.
:::

:::counterexample[바람이 부는 곳]
이 정리는 정지한 매질의 헬름홀츠 방정식에 대한 것입니다. 바람이 불면 방정식에 한 방향의 일계 미분이 들어가서 증명에 쓴 대칭이 깨집니다. 바람이 부는 쪽으로는 소리가 잘 들리고 거슬러서는 잘 들리지 않는 일이 이 정리와 어긋나지 않는 까닭입니다.
:::

## 확인 질문

:::check[벽이 소리를 삼켜도 상반성이 성립하는 까닭은 무엇인가요?]
증명은 $u_1u_2$의 꼴의 적분이 두 파동에 대하여 대칭이라는 것만 씁니다. $\beta$가 복소수여도 $\int\beta t_1t_2\,d\sigma$는 대칭입니다. 에너지의 식과 달리 켤레가 나오지 않습니다.
:::

:::check[뒤로 되돌아오는 산란 A(−d, d) 에 대해 상반성은 무엇을 말해 주나요?]
아무것도 말해 주지 않습니다. $\hat{x} = -d$를 넣으면 양쪽이 모두 $A(-d, d)$입니다.
:::
