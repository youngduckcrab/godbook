---
title: 퍼텐셜과 평면파
title_en: Electromagnetic Potentials and Plane Waves
aliases: [전자기 퍼텐셜, 4-퍼텐셜, 게이지 변환, 전자기 평면파, 편극, electromagnetic potential, four-potential, gauge transformation, electromagnetic plane wave]
kind: theorem
field: relativity
msc: ["78A25", "83A05", "78A40"]
level: undergrad
proof: full
summary: 별 모양 열린집합에서 닫힌 전자기장은 1-형식의 외미분이고, 그 1-형식은 함수의 외미분만큼 자유롭다. 이것으로 빛의 빠르기로 나아가는 평면파를 만든다. 평면파가 전하와 전류 없는 맥스웰 방정식의 해가 되는 조건을 찾고, 움직이는 관찰자에게도 평면파로 보인다는 것과 진동수가 바뀌는 비율을 얻는다.
requires: [open-set-in-metric-space, electromagnetic-field, maxwell-equations, minkowski-form, differential-form, exterior-derivative, k-times-continuously-differentiable, standard-inner-product, continuously-differentiable, causal-vectors, star-shaped-open-set-in-rn, lorentz-group, pullback-of-a-form, electromagnetic-field-invariants, orthochronous-lorentz-group, lorentz-boost, doppler-effect-and-aberration, vector-fields-and-forms, poincare-lemma-for-forms, closed-and-exact-forms, rules-for-k-times-continuously-differentiable-maps, pullback-commutes-with-exterior-derivative, forms-on-r3-and-cross-product, wedge-product-properties, rotation-about-an-axis, fundamental-theorem-of-calculus-second-form, cross-product, no-vector-potential-from-flux, vector-potential]
sources:
  - ref: physlib-relativity
    loc: "Physlib/Electromagnetism/Kinematics/FieldStrength.lean:73, 194; Physlib/Electromagnetism/Kinematics/GaugeTransformation.lean:242, 260; Physlib/Electromagnetism/Vacuum/IsPlaneWave.lean:75, 370"
    checked: original
    note: "출처는 장을 퍼텐셜의 미분으로 정의하고(73행), 퍼텐셜을 로런츠 변환으로 옮기면 장도 옮겨진다는 것(194행)과 게이지 변환(GaugeTransformation.lean 242행)이 장을 바꾸지 않는다는 것(260행)을 보인다. 이 항목은 거꾸로 장에서 시작해 퍼텐셜을 찾는다. 출처의 평면파(IsPlaneWave.lean 75행)는 퍼텐셜이 있는 장 가운데 전기장과 자기장이 평면파 꼴인 것이고, 370행은 자기장이 진행 방향과 전기장으로 상수만큼을 빼고 정해진다는 것이다. 이 항목의 (5)는 꼴을 더 좁게 잡아 상수 없이 정한다."
  - ref: zakamska-special-relativity
    loc: "1.2절, 식 (1.14)와 그 뒤, p.10; 7.2절, 식 (7.9)와 그 아래 문단, p.73; 식 (7.14), p.73"
    checked: original
    note: "출처는 평면파의 위상이 관찰자에 따라 바뀌지 않는다고 놓고 도플러 식을 얻는다. 이 항목의 (6)은 장을 당겨 위상과 진폭을 함께 얻는다. 출처의 (7.14)는 프라임이 붙은 좌표계의 각과 진동수로 붙지 않은 좌표계의 진동수를 적은 꼴이다. 1.2절은 진공의 파동방정식이 빛의 빠르기로 나아가는 해를 갖는다고 적으며, 이 항목의 평면파가 그런 해이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
공간의 차원은 $3$이고 $U$는 $\mathbb{R}^{1+3}$의 [[open-set-in-metric-space|열린집합]]이다. 좌표 $x = (t, \mathbf{x})$, 형식 $dt$, ${\operatorname{wk}_a}$, ${\operatorname{fl}_a}$와 전자기장은 [[electromagnetic-field|전자기장]], $\operatorname{grad}$, $\operatorname{curl}$, $\partial_t$와 별 연산 $\star$, 맥스웰 방정식은 [[maxwell-equations|맥스웰 방정식]], $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]]의 것이다. [[differential-form|미분형식]]과 [[exterior-derivative|외미분]], $r$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다.

**퍼텐셜.** $F$가 $U$ 위의 전자기장이고 $A$가 $U$ 위의 연속미분가능한 $1$-형식일 때, $dA = F$이면 $A$를 $F$의 **퍼텐셜**(potential)이라 한다. $U$ 위의 모든 $1$-형식은 함수 $\phi : U \to \mathbb{R}$와 사상 $\mathbf{A} : U \to \mathbb{R}^3$으로
$$
A = -\phi\,dt + {\operatorname{wk}_{\mathbf{A}}}
$$
로 꼭 한 가지로 쓰인다.

**벡터의 $1$-형식.** $y \in \mathbb{R}^{1+3}$에 대하여 $w$에서의 값이 $\eta(y, w)$인 $1$-교대형식을 $y^\flat$으로 쓴다. 곧 $y^\flat = -y_0\,dt + {\operatorname{wk}_{\mathbf{y}}}$이다.

**평면파.** $\mathbf{e} \in \mathbb{R}^3$이 [[standard-inner-product|표준내적]]으로 잰 길이가 $1$인 단위벡터이고 $k = (1, \mathbf{e})$라 하자. $h : \mathbb{R} \to \mathbb{R}$가 [[continuously-differentiable|연속미분가능]]하고 $\mathbf{a}, \mathbf{b} \in \mathbb{R}^3$일 때, $\mathbb{R}^{1+3}$ 위의 전자기장
$$
\begin{aligned}
E(x) &= h(\langle \mathbf{e}, \mathbf{x} \rangle - t)\,\mathbf{a}, \\
B(x) &= h(\langle \mathbf{e}, \mathbf{x} \rangle - t)\,\mathbf{b}
\end{aligned}
$$
를 $\mathbf{e}$ 방향으로 나아가는 **평면파**(plane wave)라 한다. $k$는 미래 [[causal-vectors|빛꼴]] 벡터이고 $\langle \mathbf{e}, \mathbf{x} \rangle - t = \eta(k, x)$이다.

다음이 성립한다.

1. (퍼텐셜로 쓴 장) $A = -\phi\,dt + {\operatorname{wk}_{\mathbf{A}}}$가 연속미분가능하면 전자기장 $dA$의 전기장과 자기장은
   $$
   \begin{aligned}
   E &= -\operatorname{grad} \phi - \partial_t\mathbf{A}, \\
   B &= \operatorname{curl} \mathbf{A}
   \end{aligned}
   $$
   이다.
2. (퍼텐셜이 있을 때) $U$가 [[star-shaped-open-set-in-rn|별 모양]]이고 $F$가 연속미분가능하며 $dF = 0$이면 $F$는 퍼텐셜을 갖는다.
3. (게이지 변환) $A$가 $F$의 퍼텐셜이라 하자. $\chi : U \to \mathbb{R}$가 두 번 연속미분가능하면 $A + d\chi$도 $F$의 퍼텐셜이다. $U$가 별 모양이면 $F$의 퍼텐셜은 모두 이런 꼴이다.
4. (당김) $A$가 $F$의 퍼텐셜이고 $\Lambda \in \operatorname{O}(1, 3)$([[lorentz-group|로런츠 군]]), $c \in \mathbb{R}^{1+3}$, $f(x) = \Lambda x + c$이면 [[pullback-of-a-form|당김]] $f^*A$는 $f^{-1}(U)$ 위에서 $f^*F$의 퍼텐셜이다.
5. (**평면파가 해가 되는 조건**) 평면파에서 $h$가 상수함수가 아니라고 하자. 평면파가 $\mathcal{J} = 0$으로 맥스웰 방정식을 만족하는 것은 정확히
   $$
   \langle \mathbf{e}, \mathbf{a} \rangle = 0, \qquad \mathbf{b} = \mathbf{e} \times \mathbf{a}
   $$
   일 때이다. 이때
   $$
   F(x) = h(\eta(k, x))\,k^\flat \wedge (0, \mathbf{a})^\flat
   $$
   이다. $h$의 부정적분 $G$, 곧 $G' = h$인 함수로 $A(x) = G(\eta(k, x))\,(0, \mathbf{a})^\flat$로 두면 $A$는 $F$의 퍼텐셜이다. $\lVert E \rVert = \lVert B \rVert$이고 $\langle E, B \rangle = 0$이므로, $F$는 $0$이 아닌 점마다 [[electromagnetic-field-invariants|널]]이다. $\mathbf{a}$를 이 평면파의 **편극**(polarization) 벡터라 한다.
6. (움직이는 관찰자가 보는 평면파) $F$가 (5)의 조건을 만족하는 평면파이고 $\Lambda \in \operatorname{O}^{+}(1, 3)$([[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]), $c \in \mathbb{R}^{1+3}$, $f(x) = \Lambda x + c$라 하자. 실수 $\nu' > 0$과 단위벡터 $\mathbf{e}'$이 꼭 하나씩 있어 $\Lambda^{-1}k = \nu'(1, \mathbf{e}')$이다. $\langle \mathbf{e}', \mathbf{a}' \rangle = 0$이고 $\lVert \mathbf{a}' \rVert = \lVert \mathbf{a} \rVert$인 $\mathbf{a}' \in \mathbb{R}^3$이 있어, $f^*F$의 전기장과 자기장은
   $$
   \begin{aligned}
   E'(x) &= \nu'h\bigl(\nu'(\langle \mathbf{e}', \mathbf{x} \rangle - t) \\
   &\qquad + \eta(k, c)\bigr)\,\mathbf{a}', \\
   B'(x) &= \mathbf{e}' \times E'(x)
   \end{aligned}
   $$
   이다. $\Lambda$가 $u = \gamma(1, \mathbf{v})$의 [[lorentz-boost|부스트]] $L_u$이면 $\nu' = \gamma(1 - \langle \mathbf{v}, \mathbf{e} \rangle)$이고, $\nu'$과 $\mathbf{e}'$은 [[doppler-effect-and-aberration|도플러 효과와 광행차]]의 것과 같다.
:::

:::english
The dimension of space is $3$ and $U$ is an open subset of $\mathbb{R}^{1+3}$. The coordinates $x = (t, \mathbf{x})$, the forms $dt$, ${\operatorname{wk}_a}$, ${\operatorname{fl}_a}$ and electromagnetic fields are as before, $\operatorname{grad}$, $\operatorname{curl}$, $\partial_t$, the star operation $\star$ and Maxwell's equations are those of the item on Maxwell's equations, and $\eta$ and $q$ are those of Minkowski space. Differential forms, the exterior derivative and $r$ times continuous differentiability have their usual meanings.

**Potentials.** Let $F$ be an electromagnetic field on $U$ and let $A$ be a continuously differentiable $1$-form on $U$. If $dA = F$, then $A$ is called a **potential** of $F$. Every $1$-form on $U$ is written in exactly one way as
$$
A = -\phi\,dt + {\operatorname{wk}_{\mathbf{A}}}
$$
with a function $\phi : U \to \mathbb{R}$ and a map $\mathbf{A} : U \to \mathbb{R}^3$.

**The $1$-form of a vector.** For $y \in \mathbb{R}^{1+3}$, write $y^\flat$ for the alternating $1$-form whose value at $w$ is $\eta(y, w)$. That is, $y^\flat = -y_0\,dt + {\operatorname{wk}_{\mathbf{y}}}$.

**Plane waves.** Let $\mathbf{e} \in \mathbb{R}^3$ be a unit vector and $k = (1, \mathbf{e})$. For a continuously differentiable $h : \mathbb{R} \to \mathbb{R}$ and $\mathbf{a}, \mathbf{b} \in \mathbb{R}^3$, the electromagnetic field
$$
\begin{aligned}
E(x) &= h(\langle \mathbf{e}, \mathbf{x} \rangle - t)\,\mathbf{a}, \\
B(x) &= h(\langle \mathbf{e}, \mathbf{x} \rangle - t)\,\mathbf{b}
\end{aligned}
$$
on $\mathbb{R}^{1+3}$ is called a **plane wave** travelling in the direction $\mathbf{e}$. The vector $k$ is a future lightlike vector and $\langle \mathbf{e}, \mathbf{x} \rangle - t = \eta(k, x)$.

The following hold.

1. (The field of a potential) If $A = -\phi\,dt + {\operatorname{wk}_{\mathbf{A}}}$ is continuously differentiable, the electric and magnetic fields of the electromagnetic field $dA$ are
   $$
   \begin{aligned}
   E &= -\operatorname{grad} \phi - \partial_t\mathbf{A}, \\
   B &= \operatorname{curl} \mathbf{A} .
   \end{aligned}
   $$
2. (Existence of a potential) If $U$ is star-shaped, $F$ is continuously differentiable and $dF = 0$, then $F$ has a potential.
3. (Gauge transformations) Let $A$ be a potential of $F$. If $\chi : U \to \mathbb{R}$ is twice continuously differentiable, then $A + d\chi$ is also a potential of $F$. If $U$ is star-shaped, every potential of $F$ has this form.
4. (Pullback) If $A$ is a potential of $F$, $\Lambda \in \operatorname{O}(1, 3)$, $c \in \mathbb{R}^{1+3}$ and $f(x) = \Lambda x + c$, then the pullback $f^*A$ is a potential of $f^*F$ on $f^{-1}(U)$.
5. (**When a plane wave is a solution**) In a plane wave, suppose that $h$ is not constant. The plane wave satisfies Maxwell's equations with $\mathcal{J} = 0$ if and only if
   $$
   \langle \mathbf{e}, \mathbf{a} \rangle = 0, \qquad \mathbf{b} = \mathbf{e} \times \mathbf{a} .
   $$
   In this case
   $$
   F(x) = h(\eta(k, x))\,k^\flat \wedge (0, \mathbf{a})^\flat .
   $$
   If $G$ is an antiderivative of $h$, that is, $G' = h$, and $A(x) = G(\eta(k, x))\,(0, \mathbf{a})^\flat$, then $A$ is a potential of $F$. Since $\lVert E \rVert = \lVert B \rVert$ and $\langle E, B \rangle = 0$, $F$ is null at every point where it is not $0$. The vector $\mathbf{a}$ is called the **polarization** vector of this plane wave.
6. (Plane waves seen by a moving observer) Let $F$ be a plane wave satisfying the condition in (5), let $\Lambda \in \operatorname{O}^{+}(1, 3)$, $c \in \mathbb{R}^{1+3}$ and $f(x) = \Lambda x + c$. There are exactly one real number $\nu' > 0$ and exactly one unit vector $\mathbf{e}'$ with $\Lambda^{-1}k = \nu'(1, \mathbf{e}')$. There is $\mathbf{a}' \in \mathbb{R}^3$ with $\langle \mathbf{e}', \mathbf{a}' \rangle = 0$ and $\lVert \mathbf{a}' \rVert = \lVert \mathbf{a} \rVert$ such that the electric and magnetic fields of $f^*F$ are
   $$
   \begin{aligned}
   E'(x) &= \nu'h\bigl(\nu'(\langle \mathbf{e}', \mathbf{x} \rangle - t) \\
   &\qquad + \eta(k, c)\bigr)\,\mathbf{a}', \\
   B'(x) &= \mathbf{e}' \times E'(x) .
   \end{aligned}
   $$
   If $\Lambda$ is the boost $L_u$ of $u = \gamma(1, \mathbf{v})$, then $\nu' = \gamma(1 - \langle \mathbf{v}, \mathbf{e} \rangle)$, and $\nu'$ and $\mathbf{e}'$ are those of the Doppler effect and aberration.
:::

## 직관

맥스웰 방정식의 첫째 식 $dF = 0$은 $A$가 두 번 연속미분가능하고 $F = dA$이면 저절로 성립합니다. 여섯 함수 $E$, $B$ 대신 네 함수 $\phi$, $\mathbf{A}$만 다루면 됩니다. 정전기에서 쓰는 $E = -\operatorname{grad} \phi$는 $\mathbf{A}$가 시간에 따라 변하지 않는 경우입니다. [[potential-of-a-vector-field|벡터장의 퍼텐셜]]은 그래디언트가 바로 그 벡터장인 함수였으므로, 거기서 말하는 $E$의 퍼텐셜은 $-\phi$입니다. 그 대신 퍼텐셜은 하나로 정해지지 않습니다. 함수의 외미분을 더해도 장은 같습니다. 높이의 기준을 어디에 잡아도 기울기가 같은 것을 넓힌 것입니다.

평면파는 $\langle \mathbf{e}, \mathbf{x} \rangle - t$의 값으로만 정해지므로, 같은 값을 갖는 평면 $\langle \mathbf{e}, \mathbf{x} \rangle = t + \text{상수}$가 시간이 지나면 빠르기 $1$로 $\mathbf{e}$ 쪽으로 나아갑니다. 맥스웰 방정식은 이런 장에 두 가지를 요구합니다. 전기장이 진행 방향과 수직이어야 하고, 자기장은 진행 방향과 전기장으로 정해집니다. 파동의 모양 $h$ 말고 더 고를 수 있는 것은 전기장이 어느 쪽으로 얼마나 흔들리는가이고, 그것이 편극입니다.

달리면서 보아도 평면파는 평면파입니다. 진행 방향은 광행차만큼 기울고, 진동수에는 도플러 효과의 비율 $\nu'$이 곱해집니다. (6)은 진폭에도 같은 비율이 곱해진다고 말합니다. 빛을 쫓아가면 붉어지면서 어두워집니다.

## 증명

:::idea
퍼텐셜에 관한 것은 푸앵카레 보조정리를 시공간의 $2$-형식에 쓴 것이다. 평면파는 $k^\flat \wedge \psi = 0$이라는 대수의 조건으로 바꾼다. 여기서 $\psi$는 상수 $2$-형식이다.
:::

:::hint
$\psi$가 상수 $2$-형식이고 $F = h(\eta(k, x))\psi$이면 $dF = h'(\eta(k, x))\,k^\flat \wedge \psi$입니다. $\star F = h(\eta(k, x)){\star\psi}$에도 같은 식을 씁니다.
:::

:::hint
(6)에서는 $k^\flat$과 $(0, \mathbf{a})^\flat$을 따로 당깁니다. $(0, \mathbf{a})$를 옮긴 벡터의 시간 성분이 $0$이 아니면 $k$를 옮긴 벡터의 배수를 더해 $0$으로 만듭니다. 쐐기곱은 바뀌지 않습니다.
:::

:::proof
**(1)의 증명.** $d\phi = (\partial_t\phi)\,dt + {\operatorname{wk}_{\operatorname{grad} \phi}}$이고 $dt \wedge dt = 0$이므로 [[exterior-derivative|외미분]]의 (6)의 (iii)에 의해 $d(-\phi\,dt) = -{\operatorname{wk}_{\operatorname{grad} \phi}} \wedge dt$이다. 또
$$
\begin{aligned}
&d({\operatorname{wk}_{\mathbf{A}}}) \\
&\ = d\mathbf{A}_1 \wedge dx_1 + d\mathbf{A}_2 \wedge dx_2 \\
&\quad + d\mathbf{A}_3 \wedge dx_3
\end{aligned}
$$
에서 시간으로 미분한 항의 합은 $dt \wedge {\operatorname{wk}_{\partial_t\mathbf{A}}} = -{\operatorname{wk}_{\partial_t\mathbf{A}}} \wedge dt$이고, 공간으로 미분한 항의 합은 [[vector-fields-and-forms|벡터장과 형식]]의 (4)와 같은 계산으로 ${\operatorname{fl}_{\operatorname{curl} \mathbf{A}}}$이다. 더하면
$$
\begin{aligned}
dA &= {\operatorname{wk}_{-\operatorname{grad} \phi - \partial_t\mathbf{A}}} \wedge dt \\
&\quad + {\operatorname{fl}_{\operatorname{curl} \mathbf{A}}}
\end{aligned}
$$
이다. 분해는 하나뿐이다([[electromagnetic-field|전자기장은 2-형식이다]]의 (1)).

**(2)의 증명.** $F$는 닫힌 $2$-형식이고 $U$는 어떤 $p$에 대해 별 모양이므로 [[poincare-lemma-for-forms|미분형식의 푸앵카레 보조정리]]의 (3)에 의해 $F = d(\operatorname{K}_pF)$이다. 같은 항목의 (1)의 (ii)에 의해 $\operatorname{K}_pF$는 연속미분가능하다.

**(3)의 증명.** $\chi$가 두 번 연속미분가능하면 $d\chi$는 연속미분가능하고 $d(d\chi) = 0$이다([[closed-and-exact-forms|닫힌 형식과 완전 형식]]의 (1)). 따라서 $d(A + d\chi) = F$이다. 거꾸로 $U$가 별 모양이고 $\tilde{A}$도 퍼텐셜이면 $\tilde{A} - A$는 연속미분가능한 닫힌 $1$-형식이므로, 푸앵카레 보조정리의 (3)에 의해 연속미분가능한 함수 $\chi$로 $\tilde{A} - A = d\chi$이다. $\chi$의 편도함수는 $\tilde{A} - A$의 계수함수이고 연속미분가능하므로 $\chi$는 두 번 연속미분가능하다.

**(4)의 증명.** $f$는 모든 $r$에서 $r$번 연속미분가능하므로([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)) [[pullback-commutes-with-exterior-derivative|당김과 외미분의 교환]]의 (2)에 의해 $f^*A$는 연속미분가능하고 $d(f^*A) = f^*(dA) = f^*F$이다.

**(5)의 증명.** $\xi(x) = \eta(k, x)$라 하면 $d\xi = k^\flat$이다. $\psi = {\operatorname{wk}_{\mathbf{a}}} \wedge dt + {\operatorname{fl}_{\mathbf{b}}}$라 하면 평면파는 $F = (h \circ \xi)\psi$이고 연속미분가능하다. [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (6)과 외미분의 (6)의 (iii)에 의해
$$
\begin{aligned}
dF &= (h' \circ \xi)\,k^\flat \wedge \psi, \\
d(\star F) &= (h' \circ \xi)\,k^\flat \wedge {\star\psi}
\end{aligned}
$$
이다. $h$가 상수가 아니므로 $h'(\xi_0) \ne 0$인 실수 $\xi_0$이 있고, $\xi$는 모든 실수를 값으로 가진다. 그러므로 $\mathcal{J} = 0$인 맥스웰 방정식은 정확히 $k^\flat \wedge \psi = 0$이고 $k^\flat \wedge {\star\psi} = 0$인 것이다.

$k^\flat = -dt + {\operatorname{wk}_{\mathbf{e}}}$이다. [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (6)과 (7)의 (iii)을 공간의 사영으로 당겨 쓰고 $dt \wedge {\operatorname{fl}_{\mathbf{b}}} = {\operatorname{fl}_{\mathbf{b}}} \wedge dt$([[wedge-product-properties|쐐기곱의 성질]]의 (2))를 쓰면
$$
\begin{aligned}
&k^\flat \wedge \psi \\
&\ = \langle \mathbf{e}, \mathbf{b} \rangle\,dx_1 \wedge dx_2 \wedge dx_3 \\
&\quad + {\operatorname{fl}_{\mathbf{e} \times \mathbf{a} - \mathbf{b}}} \wedge dt
\end{aligned}
$$
이다. 이것이 $0$인 것은 정확히 $\langle \mathbf{e}, \mathbf{b} \rangle = 0$이고 $\mathbf{b} = \mathbf{e} \times \mathbf{a}$일 때이고, 뒤의 식이 성립하면 앞의 식은 저절로 성립한다. $\star\psi$는 $\mathbf{a}$, $\mathbf{b}$ 자리에 $-\mathbf{b}$, $\mathbf{a}$를 넣은 것이므로, $k^\flat \wedge {\star\psi} = 0$인 것은 정확히 $\langle \mathbf{e}, \mathbf{a} \rangle = 0$이고 $\mathbf{a} = -\mathbf{e} \times \mathbf{b}$일 때이다.

두 조건이 모두 성립하면 진술의 두 식이 성립한다. 거꾸로 진술의 두 식이 성립하면
$$
\begin{aligned}
-\mathbf{e} \times \mathbf{b} &= -\mathbf{e} \times (\mathbf{e} \times \mathbf{a}) \\
&= \lVert \mathbf{e} \rVert^2\mathbf{a} - \langle \mathbf{e}, \mathbf{a} \rangle\mathbf{e} = \mathbf{a}
\end{aligned}
$$
이다. 가운데 등식은 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (1)의 (iii)의 등식 $K_{\mathbf{e}}K_{\mathbf{e}}\mathbf{a} = \langle \mathbf{e}, \mathbf{a} \rangle\mathbf{e} - \lVert \mathbf{e} \rVert^2\mathbf{a}$이다. 그러므로 두 조건이 모두 성립한다.

이때
$$
\begin{aligned}
k^\flat \wedge (0, \mathbf{a})^\flat &= (-dt + {\operatorname{wk}_{\mathbf{e}}}) \wedge {\operatorname{wk}_{\mathbf{a}}} \\
&= {\operatorname{wk}_{\mathbf{a}}} \wedge dt + {\operatorname{fl}_{\mathbf{e} \times \mathbf{a}}} \\
&= \psi
\end{aligned}
$$
이다. $h$는 연속이므로 $G$가 있고([[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)) $G$는 두 번 연속미분가능하다. 따라서 $A$는 연속미분가능하고 $dA = (h \circ \xi)\,k^\flat \wedge (0, \mathbf{a})^\flat = F$이다. $\lVert \mathbf{e} \times \mathbf{a} \rVert = \lVert \mathbf{a} \rVert$이고 $\langle \mathbf{a}, \mathbf{e} \times \mathbf{a} \rangle = 0$이므로([[cross-product|외적]]의 (3), (4)) 마지막 말이 나온다.

**(6)의 증명.** $\Lambda^{-1} \in \operatorname{O}^{+}(1, 3)$이므로 $k' = \Lambda^{-1}k$는 미래 빛꼴 벡터이다(시간 방향을 지키는 로런츠 변환의 (2), (3)). $\nu' = k'_0 > 0$으로 두면 $\lVert \mathbf{k}' \rVert = \nu'$이므로 $k' = \nu'(1, \mathbf{e}')$이고, $\nu'$과 $\mathbf{e}'$은 하나뿐이다.

$y \in \mathbb{R}^{1+3}$이면 $\eta(y, \Lambda w) = \eta(\Lambda^{-1}y, w)$이므로 상수 형식 $y^\flat$의 당김은 $f^*(y^\flat) = (\Lambda^{-1}y)^\flat$이다. $\eta(k, f(x)) = \eta(k', x) + \eta(k, c)$이므로 $a^\circ = \Lambda^{-1}(0, \mathbf{a})$라 하면
$$
\begin{aligned}
(f^*F)(x) &= h\bigl(\eta(k', x) + \eta(k, c)\bigr) \\
&\qquad \cdot k'^\flat \wedge a^{\circ\flat}
\end{aligned}
$$
이다. $a' = a^\circ - (a^\circ_0/\nu')k'$의 시간 성분은 $0$이므로 $a' = (0, \mathbf{a}')$으로 쓴다. $k'^\flat \wedge k'^\flat = 0$이므로 $k'^\flat \wedge a^{\circ\flat} = k'^\flat \wedge a'^\flat$이다. $\eta(k', k') = 0$이고 $\eta(k', a^\circ) = \eta(k, (0, \mathbf{a})) = \langle \mathbf{e}, \mathbf{a} \rangle = 0$이므로
$$
\begin{aligned}
\nu'\langle \mathbf{e}', \mathbf{a}' \rangle &= \eta(k', a') = 0, \\
\lVert \mathbf{a}' \rVert^2 &= q(a') = q(a^\circ) = \lVert \mathbf{a} \rVert^2
\end{aligned}
$$
이다. $k'^\flat = \nu'(1, \mathbf{e}')^\flat$이므로 (5)의 증명의 계산에 의해
$$
\begin{aligned}
&k'^\flat \wedge a'^\flat \\
&\ = \nu'\bigl({\operatorname{wk}_{\mathbf{a}'}} \wedge dt + {\operatorname{fl}_{\mathbf{e}' \times \mathbf{a}'}}\bigr)
\end{aligned}
$$
이고, $\eta(k', x) = \nu'(\langle \mathbf{e}', \mathbf{x} \rangle - t)$이다. 이것이 적은 식이다.

$\Lambda = L_u$이면 $k = (1, \mathbf{e})$에 [[doppler-effect-and-aberration|도플러 효과와 광행차]]의 (1)을 진동수 $1$로 쓴 값은 $-\eta(k, u) = \gamma(1 - \langle \mathbf{v}, \mathbf{e} \rangle)$이고, 이것은 $-\eta(\Lambda^{-1}k, e_0) = \nu'$과 같다. 그 항목의 (5)의 $\mathbf{e}'$도 $L_u^{-1}k = \nu'(1, \mathbf{e}')$으로 정한 것이다.
:::

## 예시와 반례

:::example[같은 전기장의 두 퍼텐셜]
$E_0 \in \mathbb{R}^3$이고 $E = E_0$, $B = 0$인 고른 장을 생각합시다. $\phi = -\langle E_0, \mathbf{x} \rangle$, $\mathbf{A} = 0$은 퍼텐셜입니다. $\phi = 0$, $\mathbf{A} = -tE_0$도 그렇습니다. 둘의 차는 $\chi(t, \mathbf{x}) = -t\langle E_0, \mathbf{x} \rangle$의 외미분입니다. 실제로 $d\chi = -\langle E_0, \mathbf{x} \rangle\,dt - t\,{\operatorname{wk}_{E_0}}$입니다. 첫째 것에서는 장이 $\phi$에만, 둘째 것에서는 $\mathbf{A}$에만 들어 있습니다.
:::

:::example[쫓아가며 본 빛]
$\mathbf{e} = (1, 0, 0)$, $\mathbf{a} = (0, 1, 0)$이고 $h(s) = \cos s$인 평면파는 $E = (0, \cos(x_1 - t), 0)$, $B = (0, 0, \cos(x_1 - t))$입니다. 같은 방향으로 $\mathbf{v} = (\frac{3}{5}, 0, 0)$으로 쫓아가면 $\nu' = \frac{5}{4}(1 - \frac{3}{5}) = \frac{1}{2}$이므로
$$
\begin{aligned}
E' &= \bigl(0,\ \tfrac{1}{2}\cos\tfrac{1}{2}(x_1 - t),\ 0\bigr), \\
B' &= \bigl(0,\ 0,\ \tfrac{1}{2}\cos\tfrac{1}{2}(x_1 - t)\bigr)
\end{aligned}
$$
입니다. 진동수와 진폭이 함께 반이 되었습니다. 마주 달리면 $\mathbf{v} = (-\frac{3}{5}, 0, 0)$이므로 둘 다 두 배가 됩니다.
:::

:::counterexample[구멍이 있으면 퍼텐셜이 없을 수 있다]
$U = \mathbb{R} \times (\mathbb{R}^3 - \{0\})$에서 $E = 0$, $B(t, \mathbf{x}) = \lVert \mathbf{x} \rVert^{-3}\mathbf{x}$라 합시다. $\operatorname{div} B = 0$이므로([[no-vector-potential-from-flux|유량이 0 이 아니면 벡터 퍼텐셜이 없다]]의 (3)) $dF = 0$입니다. 퍼텐셜이 있다면 (1)에 의해 $t = 0$에서의 $\mathbf{A}$가 $B$의 [[vector-potential|벡터 퍼텐셜]]이 되는데, 같은 항목의 (3)의 (iii)에 의해 그런 것은 없습니다. 이 $U$는 별 모양이 아닙니다.
:::

:::counterexample[진행 방향으로 흔들리는 평면파는 없다]
$\mathbf{a} = \mathbf{e}$이고 $\mathbf{b} = 0$이면 $\mathbf{b} = \mathbf{e} \times \mathbf{a}$는 성립하지만 $\langle \mathbf{e}, \mathbf{a} \rangle = 1$입니다. 이때 $\operatorname{div} E = h'(\langle \mathbf{e}, \mathbf{x} \rangle - t)$이므로 $h$가 상수가 아니면 전하가 있어야 합니다. 소리는 나아가는 방향으로 흔들리지만, 전하와 전류가 없는 곳의 전자기 평면파는 그럴 수 없습니다.
:::

:::counterexample[h 가 상수이면 (5)의 조건이 필요하지 않다]
$h = 1$이면 평면파는 값이 늘 같은 장이고, $\mathbf{a}$와 $\mathbf{b}$가 무엇이든 $\mathcal{J} = 0$으로 맥스웰 방정식을 만족합니다. 그래서 (5)에서는 $h$가 상수가 아니라고 가정했습니다.
:::

## 확인 질문

:::check[서로 반대 방향으로 나아가는 두 평면파의 합도 평면파인가?]
맥스웰 방정식은 선형이므로 합도 해입니다. 그러나 평면파가 아닐 수 있습니다. 예를 들어 $E = (0, \cos(x_1 - t) + \cos(x_1 + t), 0)$, $B = (0, 0, \cos(x_1 - t) - \cos(x_1 + t))$는 $t = 0$, $\mathbf{x} = 0$에서 $E = (0, 2, 0)$, $B = 0$입니다. (5)의 조건을 만족하는 평면파라면 어느 점에서나 두 장의 길이가 같아야 하므로 이것은 그런 평면파가 아닙니다.
:::

:::check[퍼텐셜에 상수 1-형식을 더하면 장이 바뀌는가?]
바뀌지 않습니다. $y \in \mathbb{R}^{1+3}$이면 $y^\flat$은 $\chi(x) = \eta(y, x)$의 외미분이므로 (3)의 게이지 변환입니다.
:::
