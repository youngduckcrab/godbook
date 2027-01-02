---
title: 작은 원 위의 적분이 정하는 범함수
title_en: The Functional Given by Integration over a Small Circle
aliases: [원 위의 적분 범함수, 구멍의 원 위의 평균, circle mean functional]
kind: lemma
field: partial-differential-equations
msc: ["46E35", "35J25"]
level: undergrad
summary: "반지름이 ε인 원 위의 적분은 발산 정리로 원판 위의 적분으로 바꿀 수 있고, 그렇게 적으면 𝐇¹₀(Ω)의 모든 원소에서 뜻이 있는 유계 선형 범함수가 된다. 이 범함수는 원판 위에서 0인 원소를 0으로 보내고, 원판 위에서 연속미분가능한 함수로 주어진 원소에서는 그 함수를 원 위에서 적분한 값을 준다."
requires: [hole-with-dirichlet-condition, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, sobolev-space-h1-zero, weak-derivative, space-of-bounded-operators, vector-fields-and-forms, divergence-theorem-on-familiar-regions, k-times-continuously-differentiable, harmonic-function-in-rn, cauchy-schwarz-inequality, area-of-a-disc, mean-value-property-of-harmonic-functions, weak-derivatives-of-classical-functions, poincare-friedrichs-inequality, heine-borel-in-rn, logarithmic-cutoffs-at-a-point]
proof: full
sources:
  - ref: afraites-et-al-dirichlet-obstacle-topological-sensitivity
    loc: "식 (5.13) (p.10), Proposition 5.9 의 증명 (p.17)"
    checked: original
    note: "출처는 기본해의 법선 도함수를 구멍의 경계에서 적분한 값을 발산 정리로 구하고, 이것을 비용의 첫 항을 계산하는 데 쓴다. 그 계산에서 수반 상태의 구멍 경계 위의 적분이 나온다. 이 항목은 그 적분을 𝐇¹₀(Ω)의 범함수로 정하는 보조정리이고, 진술과 증명은 이 강의에 맞추어 적었다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$, $z$, $\rho_0$, $W_\varepsilon$은 [[hole-with-dirichlet-condition|디리클레 조건을 준 구멍]]의 설정을 따르고 $0 < \varepsilon \le \rho_0$이다. $C_c^1(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $J_V$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]], 유계인 선형 범함수의 공간 $\mathscr{L}(\mathbf{H}^1_0(\Omega), \mathbb{R})$는 [[space-of-bounded-operators|유계 작용소의 공간]], $\operatorname{grad}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 $k = 1$인 경우, 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 것이다. $y(\theta) = (\cos\theta, \sin\theta)$로 쓴다.

**범함수 $m_\varepsilon$.** $B = B(z, \varepsilon)$으로 줄여 쓰고, $j = 1, 2$에 대하여 $x$에서의 값이 $x_j - z_j$인 함수를 $\xi_j$라 하자. $v \in \mathbf{H}^1_0(\Omega)$에 대하여
$$
\begin{aligned}
m_\varepsilon(v) &= \frac{1}{\varepsilon^2}\Bigl( 2\langle \operatorname{res}_Bv, J_B1 \rangle \\
&\quad + \sum_{j=1}^{2} \langle \operatorname{res}_B\mathsf{D}_jv, J_B\xi_j \rangle \Bigr)
\end{aligned}
$$
로 둔다. 글자 $m_\varepsilon$은 이 단원의 이름이다.

1. (원 위의 적분을 원판 위의 적분으로) $\psi$가 $C(z, \varepsilon)$을 포함하는 열린집합 위의 연속미분가능한 함수이면
   $$
   \begin{aligned}
   &\int_0^{2\pi} \psi(z + \varepsilon\,y(\theta))\,d\theta \\
   &= \frac{1}{\varepsilon^2}\int_{C(z, \varepsilon)} \bigl( 2\psi(x) \\
   &\qquad + \langle x - z, \operatorname{grad} \psi(x) \rangle \bigr)\,dx
   \end{aligned}
   $$
   이다.
2. (유계) $m_\varepsilon \in \mathscr{L}(\mathbf{H}^1_0(\Omega), \mathbb{R})$이고, 모든 $v \in \mathbf{H}^1_0(\Omega)$에서
   $$
   |m_\varepsilon(v)| \le \frac{2\sqrt{\pi}}{\varepsilon}\lVert v \rVert + \sqrt{\pi}\,\lVert \mathsf{D}v \rVert
   $$
   이다. $m_\varepsilon(v)$는 $\operatorname{res}_Bv$로 정해진다. 특히 $v \in W_\varepsilon$이면 $m_\varepsilon(v) = 0$이다.
3. (함수로 주어진 원소) $\psi$가 (1)과 같고 $v \in \mathbf{H}^1_0(\Omega)$가 $\operatorname{res}_Bv = J_B\psi$를 만족하면
   $$
   m_\varepsilon(v) = \int_0^{2\pi} \psi(z + \varepsilon\,y(\theta))\,d\theta
   $$
   이다. $\varphi \in C_c^1(\Omega)$일 때 $v = J_\Omega\varphi$와 $\psi = \varphi$가 그러하다. $\psi$가 조화함수이면 $m_\varepsilon(v) = 2\pi\psi(z)$이다.
4. (하나뿐임) $m \in \mathscr{L}(\mathbf{H}^1_0(\Omega), \mathbb{R})$이 모든 $\varphi \in C_c^1(\Omega)$에서 $m(J_\Omega\varphi) = \int_0^{2\pi} \varphi(z + \varepsilon\,y(\theta))\,d\theta$를 만족하면 $m = m_\varepsilon$이다.
:::

:::english
In the setting of a hole with a Dirichlet condition let $0 < \varepsilon \le \rho_0$, $B = B(z, \varepsilon)$, $y(\theta) = (\cos\theta, \sin\theta)$ and $\xi_j(x) = x_j - z_j$. For $v \in \mathbf{H}^1_0(\Omega)$ put
$$
\begin{aligned}
m_\varepsilon(v) &= \frac{1}{\varepsilon^2}\Bigl( 2\langle \operatorname{res}_Bv, J_B1 \rangle \\
&\quad + \sum_{j=1}^{2} \langle \operatorname{res}_B\mathsf{D}_jv, J_B\xi_j \rangle \Bigr).
\end{aligned}
$$

1. If $\psi$ is continuously differentiable on an open set containing $C(z, \varepsilon)$, then
   $$
   \begin{aligned}
   &\int_0^{2\pi} \psi(z + \varepsilon\,y(\theta))\,d\theta \\
   &= \frac{1}{\varepsilon^2}\int_{C(z, \varepsilon)} \bigl( 2\psi(x) \\
   &\qquad + \langle x - z, \operatorname{grad} \psi(x) \rangle \bigr)\,dx.
   \end{aligned}
   $$
2. $m_\varepsilon$ is a bounded linear functional on $\mathbf{H}^1_0(\Omega)$ with $|m_\varepsilon(v)| \le 2\sqrt{\pi}\,\varepsilon^{-1}\lVert v \rVert + \sqrt{\pi}\,\lVert \mathsf{D}v \rVert$. It depends only on $\operatorname{res}_Bv$; in particular $m_\varepsilon(v) = 0$ for $v \in W_\varepsilon$.
3. If $\psi$ is as in (1) and $\operatorname{res}_Bv = J_B\psi$, then $m_\varepsilon(v) = \int_0^{2\pi} \psi(z + \varepsilon\,y(\theta))\,d\theta$. This applies to $v = J_\Omega\varphi$, $\psi = \varphi$ with $\varphi \in C_c^1(\Omega)$. If $\psi$ is harmonic, then $m_\varepsilon(v) = 2\pi\psi(z)$.
4. A bounded linear functional on $\mathbf{H}^1_0(\Omega)$ whose value at $J_\Omega\varphi$ is $\int_0^{2\pi} \varphi(z + \varepsilon\,y(\theta))\,d\theta$ for every $\varphi \in C_c^1(\Omega)$ equals $m_\varepsilon$.
:::

## 직관

구멍을 내면 해의 모양은 구멍의 원 위에서 해가 가졌던 값에 따라 바뀝니다. 그래서 원 위의 값을 모은 수가 필요합니다. 그런데 $\mathbf{H}^1_0(\Omega)$의 원소는 함수가 아니어서 원 위의 값을 그대로 읽을 수 없습니다. 원은 부피가 $0$이라 적분으로도 보이지 않습니다.

시험함수라면 원 위의 적분을 발산 정리로 원판 위의 적분으로 바꿀 수 있습니다. 바꾼 식에는 함수와 그 도함수의 원판 위의 적분만 나오고, 이것은 $\mathbf{H}^1_0(\Omega)$의 모든 원소에서 뜻이 있습니다. 그 식을 원 위의 적분의 정의로 삼은 것이 $m_\varepsilon$입니다. 한 점에서의 값에는 이런 식이 없습니다. [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (3)에 따르면 점에서의 값은 $\mathbf{H}^1$의 노름으로 눌리지 않습니다. (2)의 어림에서도 $\varepsilon$이 $0$으로 가면 오른쪽의 계수가 커집니다.

## 증명

:::idea
벡터장 $\psi(x)(x - z)$에 발산 정리를 씁니다. 원 위에서 바깥 방향의 성분은 $\varepsilon\psi$이고, 발산은 $2\psi + \langle x - z, \operatorname{grad} \psi \rangle$입니다.
:::

:::hint
(3)에서는 먼저 $\operatorname{res}_B(\mathsf{D}_jv)$가 $\partial_j\psi$가 주는 원소임을 확인하세요. 약한 도함수는 제한과 순서를 바꿀 수 있습니다.
:::

:::proof
**1의 증명.** $F(x) = \psi(x)(x - z)$는 연속미분가능한 벡터장이고 $\operatorname{div} F(x) = 2\psi(x) + \langle x - z, \operatorname{grad} \psi(x) \rangle$이다. $F(z + \varepsilon\,y(\theta)) = \varepsilon\,\psi(z + \varepsilon\,y(\theta))\,y(\theta)$이고 $\lVert y(\theta) \rVert = 1$이므로, [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (2)의 (ii)와 (i)에 의해
$$
\begin{aligned}
&\int_{C(z, \varepsilon)} \operatorname{div} F \\
&= \varepsilon\int_0^{2\pi} \langle F(z + \varepsilon\,y(\theta)), y(\theta) \rangle\,d\theta \\
&= \varepsilon^2\int_0^{2\pi} \psi(z + \varepsilon\,y(\theta))\,d\theta
\end{aligned}
$$
이다. $\varepsilon^2$으로 나누면 된다.

**2의 증명.** $\operatorname{res}_B$와 $\mathsf{D}_j$가 선형이므로 $m_\varepsilon$은 선형이다. [[area-of-a-disc|원판의 넓이]]의 (3)에 의해 $\lVert J_B1 \rVert = \sqrt{\pi}\,\varepsilon$이다. $x \in B$에서 $\xi_1(x)^2 + \xi_2(x)^2 < \varepsilon^2$이므로 $\lVert J_B\xi_1 \rVert^2 + \lVert J_B\xi_2 \rVert^2 \le \varepsilon^2 \cdot \pi\varepsilon^2$이다. 제한은 노름을 키우지 않으므로 $\mathbf{L}^2(B)$와 $\mathbf{L}^2(B)^2$에서의 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
|m_\varepsilon(v)| &\le \frac{1}{\varepsilon^2}\bigl( 2\sqrt{\pi}\,\varepsilon\lVert v \rVert \\
&\qquad + \sqrt{\pi}\,\varepsilon^2\lVert \mathsf{D}v \rVert \bigr)
\end{aligned}
$$
이고, 이것이 진술의 부등식이다. 오른쪽은 $\lVert v \rVert_{\mathbf{H}^1}$의 상수배로 눌리므로 $m_\varepsilon$은 유계이다([[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)에 의해 $\lVert \mathsf{D}v \rVert$의 상수배로도 눌린다). [[weak-derivative|약한 도함수]]의 (5)의 (i)에 의해 $\operatorname{res}_B(\mathsf{D}_jv) = \mathsf{D}_j(\operatorname{res}_Bv)$이므로 $m_\varepsilon(v)$는 $\operatorname{res}_Bv$로 정해진다. $v \in W_\varepsilon$이면 $\operatorname{res}_Bv = 0$이므로 $m_\varepsilon(v) = 0$이다.

**3의 증명.** $\psi$와 $\partial_j\psi$는 콤팩트 집합 $C(z, \varepsilon)$([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3))에서 연속이므로 유계이고, $B$로 제한하면 $\mathcal{R}^2(B)$의 원소이다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)에 의해 $\mathsf{D}_j(J_B\psi) = J_B(\partial_j\psi)$이므로 $\operatorname{res}_B(\mathsf{D}_jv) = J_B(\partial_j\psi)$이다. 따라서
$$
\begin{aligned}
m_\varepsilon(v) &= \frac{1}{\varepsilon^2}\int_B \bigl( 2\psi(x) \\
&\quad + \langle x - z, \operatorname{grad} \psi(x) \rangle \bigr)\,dx
\end{aligned}
$$
이다. 원의 부피가 $0$이므로(원판의 넓이의 (2)) $B$ 위의 적분은 $C(z, \varepsilon)$ 위의 적분과 같고, (1)에서 첫 결론을 얻는다. $\varphi \in C_c^1(\Omega)$이면 $J_\Omega\varphi \in \mathbf{H}^1_0(\Omega)$이고($\mathbf{H}^1_0(\Omega)$의 (1)의 (i)) $\operatorname{res}_B(J_\Omega\varphi) = J_B\varphi$이다. $\psi$가 조화함수이면 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 (3)에 의해 오른쪽은 $2\pi\psi(z)$이다.

**4의 증명.** (3)에 의해 $m$과 $m_\varepsilon$은 $\varphi \in C_c^1(\Omega)$가 주는 원소에서 같다. 이런 원소 전체는 $\mathbf{H}^1_0(\Omega)$에서 조밀하고([[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (1)의 (i)) 둘 다 연속이므로 $m = m_\varepsilon$이다.
:::

## 예시와 반례

:::example[일차함수와 이차함수]
$\varphi \in C_c^1(\Omega)$가 $C(z, \varepsilon)$에서 $c + \langle b, x - z \rangle$이면 $m_\varepsilon(J_\Omega\varphi) = 2\pi c$입니다. 기울기는 보이지 않습니다. $\varphi$가 $C(z, \varepsilon)$에서 $\lVert x - z \rVert^2$이면 원 위의 값이 모두 $\varepsilon^2$이므로 $m_\varepsilon(J_\Omega\varphi) = 2\pi\varepsilon^2$입니다. 원판 위의 적분으로 셈해도 $\varepsilon^{-2}\int_{C(z, \varepsilon)} 4\lVert x - z \rVert^2\,dx = \varepsilon^{-2} \cdot 4 \cdot \frac{\pi\varepsilon^4}{2}$으로 같은 값입니다.
:::

:::counterexample[원 위의 적분이 0이어도 구멍에서 0은 아니다]
(2)의 역은 성립하지 않습니다. $\varphi \in C_c^1(\Omega)$가 $C(z, \varepsilon)$에서 $x_1 - z_1$이면 $m_\varepsilon(J_\Omega\varphi) = 0$이지만 $J_\Omega\varphi \notin W_\varepsilon$입니다. 구멍을 내면 이 원소도 바뀝니다.
:::

## 확인 질문

:::check[정의의 식에서 도함수의 항을 빼고 원판 위의 적분만 쓰면 무엇이 달라지는가?]
$\frac{2}{\varepsilon^2}\int_{C(z, \varepsilon)} \varphi$는 원판 위의 평균의 $2\pi$배입니다. $\varphi$가 $C(z, \varepsilon)$을 포함하는 열린집합에서 조화이면 원 위의 평균값 성질을 반지름으로 적분한 것이므로 원 위의 적분과 같지만, 일반적으로는 다릅니다. $\varphi$가 $C(z, \varepsilon)$에서 $\lVert x - z \rVert^2$이면 이 값은 $\pi\varepsilon^2$이고 원 위의 적분은 $2\pi\varepsilon^2$입니다.
:::

:::check[v가 B(z, ε)에서 상수 c로 주어지면 m_ε(v)는 얼마인가?]
상수함수는 조화함수이므로 (3)에 의해 $2\pi c$입니다. $\varepsilon$에 따르지 않습니다.
:::
