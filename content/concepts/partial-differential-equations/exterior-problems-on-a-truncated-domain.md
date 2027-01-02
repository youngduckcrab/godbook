---
title: 잘라 낸 영역에서 푸는 바깥 문제
title_en: Exterior Problems on a Truncated Domain
aliases: [절단 영역의 변분 문제, 바깥 문제의 약한 꼴, 투명 경계 조건의 변분 문제, truncated exterior problem, variational formulation with the DtN map]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35J20", "35P25"]
level: grad
summary: 장애물을 큰 구면으로 둘러싸고 구면에 디리클레–노이만 작용소를 걸어 바깥 문제를 유계 영역의 약한 문제로 바꾼다. 부드러운 벽, 단단한 벽, 임피던스 벽에서 모든 파수에 대하여 해가 정확히 하나 있고, 그 해가 바깥 전체의 방사하는 해로 이어지며 둘러싼 구면에 상관없다는 것을 증명한다.
requires: [dirichlet-to-neumann-map-on-a-sphere, exterior-helmholtz-problem-for-a-ball, lax-milgram-theorem, riesz-theory-of-compact-operators, compact-operator, hilbert-space-adjoint, separable-normed-space, boundary-trace-on-smooth-domains, complex-l2-and-sobolev-spaces, product-and-change-of-variables-in-h1, weak-derivative, approximation-on-smooth-domains, bounded-domain-with-smooth-boundary, multiplication-operators-on-l2-of-an-open-set, divergence-theorem-on-smooth-domains, smoothness-of-eigenfunctions, analyticity-of-helmholtz-solutions, radiation-condition, interior-impedance-problem, uniqueness-for-exterior-helmholtz-problems, combined-field-integral-equation, scattering-by-a-hard-sphere]
proof: full
sources:
  - ref: graessle-sauter-dtn-sphere
    loc: "1절 pp.1–2; 3.1절과 3.2절 pp.4–6 (구의 바깥 문제의 해와, 해의 바깥쪽 미분이 작용소의 값과 같다는 판정)"
    checked: original
    note: "1절은 물체를 담은 공에서 문제를 잘라 내고 구면에 이 작용소의 조건을 주는 방법을 설명한다. 구면의 바깥에서 방사하는 해인 것을 구면 위의 등식으로 바꾸는 부분을 견주었다. 안쪽 영역의 약한 문제와 그 존재, 유일성, 바깥으로 잇기의 증명은 이 사이트에서 썼다."
  - ref: diwan-moiola-spence-coercive-formulations
    loc: "2.1절 Definition 2.2, 식 (2.2) p.2; 식 (2.5) p.3"
    checked: original
    note: "안쪽 임피던스 문제의 표준 변분 꼴과 파수를 드러낸 노름이다. 벽의 항과 자료의 항을 적는 꼴을 견주었다. 출처의 영역은 유계 영역이고 경계 전체에 임피던스 조건을 건다."
  - ref: moiola-spence-acoustic-transmission
    loc: "Remark 3.3 p.9"
    checked: original
    note: "영역을 자르고 방사 조건 대신 임피던스 조건 ∂u/∂n − iku = 0 을 주는 방법을 적는다. 반례 'DtN 대신 ik 를 쓰면 구면이 보인다'와 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이고 $k > 0$이다. $D \subset \mathbb{R}^3$은 공집합이거나 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이고 $E = \mathbb{R}^3 - \overline{D}$는 연결이며 $\nu$는 $D$의 바깥쪽, 곧 $E$로 들어가는 쪽의 단위법벡터이다. $\overline{D} \subset B(0, R)$이고 $\Omega_R = E \cap B(0, R)$, $S_R = \{x : \lVert x \rVert = R\}$이다. $\operatorname{DtN}_R$과 $\operatorname{Trc}_R$, 노름 $\lVert w \rVert_k^2 = \lVert \mathsf{D}w \rVert^2 + k^2\lVert w \rVert^2$은 [[dirichlet-to-neumann-map-on-a-sphere|구면의 디리클레–노이만 작용소]]의 것이고, $w \in \mathbf{H}^1(\Omega_R; \mathbb{C})$의 [[boundary-trace-on-smooth-domains|경계 자취]]를 $\partial D$로 제한한 것을 $\operatorname{Trc}_Dw$로 쓴다. 방사하는 해는 [[radiation-condition|방사 조건]]의 것이다.

**두 벽.** 다음 가운데 하나를 고정한다.
- 부드러운 벽: $V_R = \{w \in \mathbf{H}^1(\Omega_R; \mathbb{C}) : \operatorname{Trc}_Dw = 0\}$이고 $\beta = 0$으로 둔다.
- 임피던스 벽: $V_R = \mathbf{H}^1(\Omega_R; \mathbb{C})$이고 $\beta : \partial D \to \mathbb{C}$는 연속이며 $\operatorname{Re}\beta \ge 0$이다. $\beta = 0$이면 단단한 벽이다.

$u, v \in V_R$에 대하여
$$
\begin{aligned}
&a_R(u, v) = \langle \mathsf{D}u, \mathsf{D}v \rangle - k^2\langle u, v \rangle \\
&\quad - \langle \operatorname{DtN}_R\operatorname{Trc}_Ru, \operatorname{Trc}_Rv \rangle_{S_R} \\
&\quad - ik\langle \mathsf{M}_\beta\operatorname{Trc}_Du, \operatorname{Trc}_Dv \rangle
\end{aligned}
$$
로 둔다. 다음이 성립한다.

1. (**형식의 성질**) $a_R$은 $V_R$ 위의 유계인 반쌍선형 형식이다.
   - (i) $D$, $R$, $k$, $\beta$로 정해지는 $\Lambda$가 있어 모든 $w \in V_R$에서 $\operatorname{Re}a_R(w, w) \ge \frac12\lVert w \rVert_{\mathbf{H}^1}^2 - \Lambda\lVert w \rVert^2$이다.
   - (ii) (파수를 드러낸 꼴) $\beta$가 실숫값이고 $k_0 > 0$, $|\beta| \le B$라 하자. $D$, $R$, $k_0$, $B$만으로 정해지는 $C_1$이 있어 모든 $k \ge k_0$과 $v, w \in V_R$에서
     $$
     \begin{aligned}
     &|a_R(v, w)| \le C_1\lVert v \rVert_k\,\lVert w \rVert_k, \\
     &\operatorname{Re}a_R(w, w) \\
     &\quad \ge \lVert w \rVert_k^2 - 2k^2\lVert w \rVert^2
     \end{aligned}
     $$
     이다.
   - (iii) $a_R(v, z) = a_R(\overline{z}, \overline{v})$이다.
2. (**존재와 유일성**) 유계인 켤레선형 함수 $F : V_R \to \mathbb{C}$마다 모든 $v \in V_R$에서 $a_R(u, v) = F(v)$인 $u \in V_R$이 정확히 하나 있다. $F$에 따르지 않는 $C$가 있어 $\lVert u \rVert_{\mathbf{H}^1} \le C\lVert F \rVert$이다.
3. (**바깥으로 잇기**) $0 < R_1 < R$이고 $\overline{D} \subset B(0, R_1)$이라 하자. $f \in \mathbf{L}^2(\Omega_R; \mathbb{C})$는 $R_1 < \lVert x \rVert < R$로 제한하면 $0$이고 $h \in \mathbf{L}^2(\partial D; \mathbb{C})$이며(부드러운 벽에서는 $h = 0$)
   $$
   F(v) = \langle f, v \rangle - \langle h, \operatorname{Trc}_Dv \rangle
   $$
   라 하자. $u$가 (2)의 해이다.
   - (i) $r > R_1$에서 방사하는 해 $U$가 정확히 하나 있어 $R_1 < r < R$에서 $u$는 $U$가 주는 원소이다.
   - (ii) $f = 0$이면 $U$는 $E$의 모든 점에서 $\operatorname{lap} U + k^2U = 0$인 매끄러운 함수로 늘어나고, $u$는 $U|_{\Omega_R}$가 주는 원소이다.
   - (iii) $R' > R_1$이라 하자. $r < R$에서 $u$이고 $r > R_1$에서 $U$인 것을 $\Omega_{R'}$로 제한하면, $R$을 $R'$으로 바꾼 같은 문제의 해이다. 곧 $U$는 $R$을 어떻게 고르든 같다.
4. (**고전적인 해와의 관계**) 임피던스 벽이고 $h : \partial D \to \mathbb{C}$가 연속이라 하자. $U$가 $E$에서 방사하는 해이고 $U$와 일계 편도함수가 $\overline{E}$의 연속함수로 넓혀진다고 하자. $U|_{\Omega_R}$가 주는 원소가 $f = 0$인 (3)의 문제의 해인 것은 정확히 $\partial D$에서
   $$
   \partial_\nu U = -ik\beta U + h
   $$
   일 때이다.
5. (**부드러운 벽의 값**) 부드러운 벽이고 $g$가 매끄러운 함수 $\widetilde{g} : \mathbb{R}^3 \to \mathbb{C}$의 $\partial D$로의 제한이라 하자. $\operatorname{Trc}_Du$가 $g$가 주는 원소이고 모든 $v \in V_R$에서 $a_R(u, v) = 0$인 $u \in \mathbf{H}^1(\Omega_R; \mathbb{C})$는 정확히 하나이고, 그것은 [[combined-field-integral-equation|결합 적분방정식과 바깥 디리클레 문제]]의 (2)의 해를 $\Omega_R$로 제한한 것이다.
6. (**계수가 달라지는 매질**) $\alpha, q : \Omega_R \to \mathbb{R}$가 유계이고 상자마다 적분가능하며 $\alpha \ge \alpha_0 > 0$이고, $r > R_1$에서 $\alpha = q = 1$이라 하자. $a_R$의 앞의 두 항을 $\langle \mathsf{M}_\alpha\mathsf{D}u, \mathsf{D}v \rangle - k^2\langle \mathsf{M}_qu, v \rangle$로 바꾼 형식에서, (2)의 결론은 다음과 같은 말이다. 모든 $v \in V_R$에서 형식의 값이 $0$인 $u \in V_R$은 $0$뿐이다. 이런 $u$는 언제나 $r > R_1$에서 $0$이다.
:::

:::english
The space dimension is $3$ and $k > 0$. Let $D \subset \mathbb{R}^3$ be empty or a bounded open set with smooth boundary, $E = \mathbb{R}^3 - \overline{D}$ connected, and $\nu$ the unit normal pointing out of $D$, that is, into $E$. Let $\overline{D} \subset B(0, R)$, $\Omega_R = E \cap B(0, R)$ and $S_R = \{x : \lVert x \rVert = R\}$. The symbols $\operatorname{DtN}_R$, $\operatorname{Trc}_R$ and the norm $\lVert w \rVert_k^2 = \lVert \mathsf{D}w \rVert^2 + k^2\lVert w \rVert^2$ are those of the Dirichlet-to-Neumann map on a sphere, and $\operatorname{Trc}_Dw$ is the restriction to $\partial D$ of the trace of $w \in \mathbf{H}^1(\Omega_R; \mathbb{C})$. Outgoing solutions are those of the radiation condition.

**Two walls.** Fix one of the following.
- Soft wall: $V_R = \{w \in \mathbf{H}^1(\Omega_R; \mathbb{C}) : \operatorname{Trc}_Dw = 0\}$, and put $\beta = 0$.
- Impedance wall: $V_R = \mathbf{H}^1(\Omega_R; \mathbb{C})$, $\beta : \partial D \to \mathbb{C}$ continuous with $\operatorname{Re}\beta \ge 0$. For $\beta = 0$ the wall is hard.

For $u, v \in V_R$ put
$$
\begin{aligned}
&a_R(u, v) = \langle \mathsf{D}u, \mathsf{D}v \rangle - k^2\langle u, v \rangle \\
&\quad - \langle \operatorname{DtN}_R\operatorname{Trc}_Ru, \operatorname{Trc}_Rv \rangle_{S_R} \\
&\quad - ik\langle \mathsf{M}_\beta\operatorname{Trc}_Du, \operatorname{Trc}_Dv \rangle .
\end{aligned}
$$
The following hold.

1. (**Properties of the form**) $a_R$ is a bounded sesquilinear form on $V_R$.
   - (i) There is $\Lambda$, determined by $D$, $R$, $k$, $\beta$, with $\operatorname{Re}a_R(w, w) \ge \frac12\lVert w \rVert_{\mathbf{H}^1}^2 - \Lambda\lVert w \rVert^2$ for all $w \in V_R$.
   - (ii) (Explicit in the wavenumber) Let $\beta$ be real-valued, $k_0 > 0$ and $|\beta| \le B$. There is $C_1$, determined by $D$, $R$, $k_0$, $B$ alone, such that for all $k \ge k_0$ and $v, w \in V_R$
     $$
     \begin{aligned}
     &|a_R(v, w)| \le C_1\lVert v \rVert_k\,\lVert w \rVert_k, \\
     &\operatorname{Re}a_R(w, w) \\
     &\quad \ge \lVert w \rVert_k^2 - 2k^2\lVert w \rVert^2 .
     \end{aligned}
     $$
   - (iii) $a_R(v, z) = a_R(\overline{z}, \overline{v})$.
2. (**Existence and uniqueness**) For every bounded antilinear $F : V_R \to \mathbb{C}$ there is exactly one $u \in V_R$ with $a_R(u, v) = F(v)$ for all $v \in V_R$. There is $C$ not depending on $F$ with $\lVert u \rVert_{\mathbf{H}^1} \le C\lVert F \rVert$.
3. (**Continuation to the exterior**) Let $0 < R_1 < R$ and $\overline{D} \subset B(0, R_1)$. Let $f \in \mathbf{L}^2(\Omega_R; \mathbb{C})$ restrict to $0$ on $R_1 < \lVert x \rVert < R$, let $h \in \mathbf{L}^2(\partial D; \mathbb{C})$ (with $h = 0$ for the soft wall), and
   $$
   F(v) = \langle f, v \rangle - \langle h, \operatorname{Trc}_Dv \rangle .
   $$
   Let $u$ be the solution in (2).
   - (i) There is exactly one outgoing solution $U$ for $r > R_1$ such that $u$ is the element given by $U$ on $R_1 < r < R$.
   - (ii) If $f = 0$, then $U$ extends to a smooth function with $\operatorname{lap} U + k^2U = 0$ at every point of $E$, and $u$ is the element given by $U|_{\Omega_R}$.
   - (iii) Let $R' > R_1$. The object equal to $u$ for $r < R$ and to $U$ for $r > R_1$, restricted to $\Omega_{R'}$, is the solution of the same problem with $R'$ in place of $R$. Thus $U$ is the same for every choice of $R$.
4. (**Classical solutions**) Let the wall be an impedance wall and $h : \partial D \to \mathbb{C}$ continuous. Let $U$ be an outgoing solution in $E$ such that $U$ and its first derivatives extend to continuous functions on $\overline{E}$. The element given by $U|_{\Omega_R}$ solves the problem in (3) with $f = 0$ exactly when on $\partial D$
   $$
   \partial_\nu U = -ik\beta U + h .
   $$
5. (**Values on a soft wall**) Let the wall be soft and $g$ the restriction to $\partial D$ of a smooth $\widetilde{g} : \mathbb{R}^3 \to \mathbb{C}$. There is exactly one $u \in \mathbf{H}^1(\Omega_R; \mathbb{C})$ such that $\operatorname{Trc}_Du$ is the element given by $g$ and $a_R(u, v) = 0$ for all $v \in V_R$. It is the restriction to $\Omega_R$ of the solution in part (2) of the theorem on the combined field integral equation.
6. (**Variable coefficients**) Let $\alpha, q : \Omega_R \to \mathbb{R}$ be bounded and integrable on every box, $\alpha \ge \alpha_0 > 0$, and $\alpha = q = 1$ for $r > R_1$. For the form in which the first two terms of $a_R$ are replaced by $\langle \mathsf{M}_\alpha\mathsf{D}u, \mathsf{D}v \rangle - k^2\langle \mathsf{M}_qu, v \rangle$, the conclusion of (2) is equivalent to the following: the only $u \in V_R$ for which the form vanishes for all $v \in V_R$ is $0$. Such a $u$ is always $0$ for $r > R_1$.
:::

## 직관

바깥 문제의 어려움은 영역이 끝없다는 것입니다. 유계 영역에서는 약한 꼴과 콤팩트 작용소의 이론이 잘 통합니다. 그래서 장애물을 구면으로 둘러싸고, 구면에서 "이 바깥으로는 나가는 파동만 있다"는 조건을 겁니다. 그 조건이 $\partial_ru = \operatorname{DtN}_Ru$입니다. 근사가 아니라 정확한 조건이므로 구면을 어디에 두든 답이 같습니다.

유일성은 에너지로 얻습니다. 밖에서 준 것이 없는데 구면으로 에너지가 나가고 벽에서도 흡수된다면, 들어오는 에너지가 없으니 나가는 것도 없어야 합니다. 구면에서 나가는 에너지가 $0$이면 구면에서의 값이 모두 $0$이고, 그러면 파동을 구면 밖에서 $0$으로 이어도 방정식이 깨지지 않습니다. 한 곳에서 $0$인 해는 이어진 영역 전체에서 $0$입니다.

경계적분방정식과 견주면 이 길은 벽의 종류를 가리지 않습니다. 단단한 벽과 임피던스 벽도 같은 증명으로 됩니다. 그 대신 얻는 해는 약한 해이고, 벽 가까이에서 얼마나 매끄러운지는 말해 주지 않습니다.

## 증명

:::idea
형식은 강압적인 형식에서 콤팩트한 부분을 뺀 것이므로 유일하면 있다. 유일성은 허수부와 해석성에서 나온다. 바깥으로 이을 때에는 안쪽의 해와 바깥쪽의 급수를 구면에서 이어 붙인 것이 구면을 건너서도 약한 꼴의 방정식을 만족한다는 것을 보인다.
:::

:::hint[1]
$a_R(u, u)$의 허수부에는 부호가 같은 두 항만 남는다.
:::

:::hint[2]
$E$의 시험함수 $\varphi$에 대하여 $\langle u, \operatorname{lap}\varphi + k^2\varphi \rangle$를 구면 안과 밖에서 따로 부분적분하여 더하라. 구면의 항이 지워진다.
:::

:::proof
$\iota : V_R \to \mathbf{L}^2(\Omega_R; \mathbb{C})$는 포함사상이다. $V_R$은 연속인 $\operatorname{Trc}_D$의 핵이거나 전체이므로 $\mathbf{H}^1(\Omega_R; \mathbb{C})$의 닫힌 부분공간이다. [[approximation-on-smooth-domains|매끄러운 영역에서의 어림과 콤팩트 포함]]의 (3)과 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (2)의 (iv)에 의해 $\iota$는 콤팩트 작용소이다.

**1의 증명.** 유계인 것은 DtN 작용소의 (3)의 (i)과 (2)의 (iii), 경계 자취의 연속성에서 나온다. 그 (2)의 (i)에서 $-\operatorname{Re}\langle \operatorname{DtN}_Rg, g \rangle_{S_R} \ge 0$이다. $|\beta| \le B$이고 $t = \operatorname{Trc}_Dw$이면
$$
\begin{aligned}
\operatorname{Re}a_R(w, w) &\ge \lVert \mathsf{D}w \rVert^2 - k^2\lVert w \rVert^2 \\
&\quad + k\langle \mathsf{M}_{\operatorname{Im}\beta}t, t \rangle
\end{aligned}
$$
이다. 경계 자취의 (2)에 의해 마지막 항의 절댓값은 $kBC'(\lVert w \rVert^2 + \lVert w \rVert\,\lVert \mathsf{D}w \rVert)$ 이하이고, 이것은 $\frac12\lVert \mathsf{D}w \rVert^2$과 $\lVert w \rVert^2$의 상수배의 합 이하이다. (i)이 나온다.

$\beta$가 실숫값이면 마지막 항이 없으므로 (ii)의 둘째 부등식이 나온다. 첫째 부등식은 DtN 작용소의 (3)의 (iii)과, 경계 자취의 (2)에서 나오는
$$
\begin{aligned}
&k\lVert \operatorname{Trc}_Dw \rVert^2 \\
&\ \le C'\bigl(k\lVert w \rVert^2 + k\lVert w \rVert\,\lVert \mathsf{D}w \rVert\bigr) \\
&\ \le C'\Bigl(\frac1{k_0} + 1\Bigr)\lVert w \rVert_k^2
\end{aligned}
$$
에서 나온다.

(iii) $V_R$은 켤레에 대하여 닫혀 있다. 앞의 두 항은 $\langle \overline{p}, \overline{q} \rangle = \langle q, p \rangle$에서, 셋째 항은 DtN 작용소의 (2)의 (iv)에서 나온다. 넷째 항은 $b = \operatorname{Re}\beta$와 $b = \operatorname{Im}\beta$마다 $\langle \mathsf{M}_b\overline{p}, \overline{q} \rangle = \langle \mathsf{M}_bq, p \rangle$인 것에서 나온다.

**2의 증명.** (유일하면 있다) (1)의 (i)에 의해 형식 $a_R(u, v) + \Lambda\langle \iota u, \iota v \rangle$는 유계이고 강압적이다. [[lax-milgram-theorem|랙스–밀그램 정리]]의 (1)과 (2)에 의해 이 형식은 가역인 $B \in \mathscr{L}(V_R)$에 의해 $\langle u, Bv \rangle_{\mathbf{H}^1}$로 적힌다. $B$의 [[hilbert-space-adjoint|수반작용소]] $B^*$도 가역이고(그 항목의 (6))
$$
\begin{aligned}
&a_R(u, v) = \langle B^*Su, v \rangle_{\mathbf{H}^1}, \\
&S = i_{V_R} - \Lambda(B^*)^{-1}\iota^*\iota
\end{aligned}
$$
이다. $F$는 $F(v) = \langle w, v \rangle_{\mathbf{H}^1}$, $\lVert w \rVert_{\mathbf{H}^1} \le \lVert F \rVert$인 $w \in V_R$로 적히므로(형식이 내적일 때의 랙스–밀그램 정리의 (3)), 문제는 $Su = (B^*)^{-1}w$이다. $(B^*)^{-1}\iota^*\iota$는 콤팩트 작용소이고([[compact-operator|콤팩트 작용소]]의 (3)) $V_R$은 가분 바나흐 공간의 닫힌 부분공간이므로 가분이다([[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (5)). [[riesz-theory-of-compact-operators|콤팩트 작용소의 리스 이론]]의 (5)와 (7)에 의해 $S$가 단사이면 유계인 역을 갖고, 그러면 (2)가 나온다. 그러므로 모든 $v$에서 $a_R(u, v) = 0$인 $u$가 $0$뿐임을 보이면 된다. 그런 $u$에서
$$
\begin{aligned}
&0 = -\operatorname{Im}a_R(u, u) \\
&\ = \operatorname{Im}\langle \operatorname{DtN}_R\operatorname{Trc}_Ru, \operatorname{Trc}_Ru \rangle_{S_R} \\
&\quad + k\langle \mathsf{M}_{\operatorname{Re}\beta}\operatorname{Trc}_Du, \operatorname{Trc}_Du \rangle
\end{aligned}
$$
이고 두 항은 $0$ 이상이다. DtN 작용소의 (2)의 (ii)에 의해 $\operatorname{Trc}_Ru = 0$이다.

$\widetilde{u} \in \mathbf{L}^2(E; \mathbb{C})$를 $\Omega_R$에서 $u$이고 $r > R$에서 $0$인 원소라 하자. $\varphi \in C_c^\infty(E)$이면 $\varphi|_{\Omega_R}$가 주는 원소는 $V_R$에 들고 $\partial D$의 둘레에서 $0$이다. 경계 자취의 (3)을 $u$와 $\partial_j\varphi$에 쓰면 $\operatorname{Trc}_Ru = 0$이므로
$$
\begin{aligned}
&\langle \widetilde{u}, \operatorname{lap}\varphi + k^2\varphi \rangle \\
&\ = -\langle \mathsf{D}u, \mathsf{D}\varphi \rangle + k^2\langle u, \varphi \rangle \\
&\ = -a_R(u, \varphi) = 0
\end{aligned}
$$
이다. [[smoothness-of-eigenfunctions|고유함수의 매끄러움]]의 (1)을 실수부와 허수부에 쓰면 $\widetilde{u}$는 $E$에서 헬름홀츠 방정식을 만족하는 매끄러운 함수가 준다. 그 함수는 $r > R$에서 $0$이고 $E$는 연결이므로 [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (2)에 의해 $0$이다.

**3의 증명.** (i) $g = \operatorname{Trc}_Ru \in \mathcal{D}_R$의 성분을 $g_n$이라 하고 $r > R$에서
$$
P = \sum_{n=0}^{\infty}\frac{\mathsf{h}_n(kr)}{\mathsf{h}_n(kR)}\,g_n(\hat{x})
$$
로 둔다. 부분합을 $P_N$, $g^N = \sum_{n \le N}g_n$이라 하자. $g_n$의 성분의 식과 $\sum_j\widehat{\mathsf{Y}}_{n,j}^2 = 2n + 1$에서 $\max|g_n| \le \sqrt{2n + 1}\,\lVert g_n \rVert/\sqrt{4\pi R^2}$이다. $|\mathsf{h}_n(kr)/\mathsf{h}_n(kR)|$은 $r > R$에서 $\frac Rr$ 이하이고, 공의 바깥 문제의 (8)의 (i)에 의해 $n$이 충분히 크면 고정한 $r_1 > R$과 $R < r_1 \le r \le r_2$에서 $\sqrt2(R/r)^{n+1}$ 이하이다. 그러므로 $P$는 $r > R$의 콤팩트 집합에서 고르게 수렴하고, [[exterior-helmholtz-problem-for-a-ball|공의 바깥 문제를 급수로 풀기]]의 (6)에 의해 방사하는 해이다. 또 $R'' > R$이면 $R < r < R''$에서
$$
\begin{aligned}
&\lVert P - P_N \rVert^2 \\
&\quad \le (R'' - R)\sum_{n > N}\lVert g_n \rVert^2 \to 0
\end{aligned}
$$
이다.

$G = \{x : R_1 < \lVert x \rVert < R''\}$라 하고 $\widetilde{u} \in \mathbf{L}^2(G; \mathbb{C})$를 $r < R$에서 $u$, $r > R$에서 $P$인 원소라 하자. $\varphi \in C_c^\infty(G)$라 하자. 안쪽에서는 경계 자취의 (3)과 $a_R(u, \varphi) = F(\varphi) = 0$에 의해
$$
\begin{aligned}
&\langle u, \operatorname{lap}\varphi + k^2\varphi \rangle_{\Omega_R} \\
&\ = \langle g, \partial_r\varphi \rangle - \langle \mathsf{D}u, \mathsf{D}\varphi \rangle + k^2\langle u, \varphi \rangle \\
&\ = \langle g, \partial_r\varphi \rangle - \langle \operatorname{DtN}_Rg, \varphi \rangle_{S_R}
\end{aligned}
$$
이다. 바깥쪽에서는 $P_N$이 $S_R$의 둘레에서 매끄러운 해이고 $S_R$에서 $\partial_rP_N = \operatorname{DtN}_Rg^N$이므로, $R < r < R''$에서 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 둘째 항등식을 쓰면
$$
\begin{aligned}
&\langle P_N, \operatorname{lap}\varphi + k^2\varphi \rangle \\
&\ = -\langle g^N, \partial_r\varphi \rangle + \langle \operatorname{DtN}_Rg^N, \varphi \rangle_{S_R}
\end{aligned}
$$
이다. $N \to \infty$로 보내면 오른쪽은 $-\langle g, \partial_r\varphi \rangle + \langle \operatorname{DtN}_Rg, \varphi \rangle_{S_R}$로 간다. 두 식을 더하면 $\langle \widetilde{u}, \operatorname{lap}\varphi + k^2\varphi \rangle = 0$이다. 고유함수의 매끄러움의 (1)에 의해 $\widetilde{u}$는 $G$의 매끄러운 해가 준다. $R''$은 임의이므로 이 해들은 $r > R_1$에서 한 함수 $U$가 되고, $r > R$에서 $U = P$이므로 $U$는 방사하는 해이다. $R_1 < r < R$에서 $U$는 $u$로 정해지므로 해석성의 (2)에 의해 $U$는 하나뿐이다.

(ii) $f = 0$이면 $\varphi \in C_c^\infty(\Omega_R)$에서 $a_R(u, \varphi) = 0$이므로 고유함수의 매끄러움의 (1)과 (2)의 (i)에 의해 $u$는 $\Omega_R$의 매끄러운 해가 준다. 그것은 $R_1 < r < R$에서 $U$와 같다.

(iii) $R_1 < \rho_0 < \rho_1 < \rho_2 < \min(R, R')$을 잡고, $r$의 함수인 매끄러운 $\chi : \mathbb{R}^3 \to [0, 1]$을 $r \le \rho_1$에서 $1$, $r \ge \rho_2$에서 $0$이 되게 잡는다. 제한한 것을 $\widehat{u}$라 하자. $\widehat{u} = \mathsf{M}_\chi u + (1 - \chi)U$이므로 [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (1)과 [[weak-derivative|약한 도함수]]의 (5)의 (ii)에 의해 $\widehat{u} \in V_{R'}$이다. $v \in V_{R'}$이라 하자. $\mathsf{M}_\chi v$는 $r \ge \rho_2$에서 $0$이므로 $V_R$의 원소로도 볼 수 있고
$$
\begin{aligned}
a_{R'}(\widehat{u}, \mathsf{M}_\chi v) &= a_R(u, \mathsf{M}_\chi v) \\
&= F(\mathsf{M}_\chi v) = F(v)
\end{aligned}
$$
이다. 마지막 등호는 $r > R_1$에서 $f = 0$이기 때문이다. $w = v - \mathsf{M}_\chi v$는 $r < \rho_1$에서 $0$이다. $\rho_0 < r < R'$에서 $U$는 경계까지 매끄러운 해이므로, 경계 자취의 (3)을 $w$와 $\partial_j\overline{U}$에 쓰고 켤레를 잡으면
$$
\begin{aligned}
&\langle \mathsf{D}U, \mathsf{D}w \rangle - k^2\langle U, w \rangle \\
&\quad = \langle \partial_rU, \operatorname{Trc}_{R'}w \rangle
\end{aligned}
$$
이다. DtN 작용소의 (1)의 (ii)에 의해 $S_{R'}$에서 $\partial_rU = \operatorname{DtN}_{R'}U$이므로 $a_{R'}(\widehat{u}, w) = 0$이다. 두 식을 더하면 $a_{R'}(\widehat{u}, v) = F(v)$이다.

**4의 증명.** $\nu'$을 $\Omega_R$의 바깥쪽 단위법벡터라 하면 $S_R$에서 $\nu' = \hat{x}$, $\partial D$에서 $\nu' = -\nu$이다. $U$는 $\Omega_R$에서 [[interior-impedance-problem|임피던스 경계 조건의 문제]]의 (2)의 매끄러움을 갖고, 상수 $1$을 그 항목의 계수로 삼으면 $\partial_{\nu'}U - ikU$를 경계 자료로 하는 문제의 해이다. 그러므로 모든 $v \in \mathbf{H}^1(\Omega_R; \mathbb{C})$에서
$$
\begin{aligned}
&\langle \mathsf{D}U, \mathsf{D}v \rangle - k^2\langle U, v \rangle \\
&\ = \langle \partial_rU, \operatorname{Trc}_Rv \rangle \\
&\qquad - \langle \partial_\nu U, \operatorname{Trc}_Dv \rangle \quad (*)
\end{aligned}
$$
이다. $S_R$에서 $\partial_rU = \operatorname{DtN}_RU$이므로 $a_R(U, v) = -\langle \partial_\nu U + ik\beta U, \operatorname{Trc}_Dv \rangle$이다. 이것이 모든 $v$에서 $-\langle h, \operatorname{Trc}_Dv \rangle$인 것은, 경계 자취의 (6)에 의해 $\operatorname{Trc}_Dv$들이 조밀하므로 정확히 $\partial_\nu U + ik\beta U = h$일 때이다.

**5의 증명.** 두 $u$의 차는 $V_R$의 원소이므로 (2)에 의해 $0$이다. 결합 적분방정식의 (2)의 해를 $U$라 하면 그 (5)에 의해 $U$의 모든 편도함수는 $\overline{E}$까지 연속으로 늘어난다. 그러므로 $U|_{\Omega_R}$가 주는 원소의 $\partial D$에서의 자취는 $g$이고 $(*)$가 성립한다. $v \in V_R$이면 $\operatorname{Trc}_Dv = 0$이므로 $a_R(U, v) = 0$이다.

**6의 증명.** $|q| \le Q$라 하자. $\mathsf{M}_\alpha$와 $\mathsf{M}_q$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]이다. (1)의 (i)의 증명에서 첫 두 항이 $\alpha_0\lVert \mathsf{D}w \rVert^2 - k^2Q\lVert w \rVert^2$ 이상이 되므로 고르딩 꼴의 부등식은 그대로 성립하고, (2)의 증명의 첫 부분이 유일하면 있다는 것을 준다. 거꾸로 (2)의 결론에는 $F = 0$일 때의 유일성이 들어 있다. 형식의 값이 모든 $v$에서 $0$인 $u$를 잡자. $\alpha$와 $q$가 실숫값이므로 허수부는 (2)의 증명과 같고 $\operatorname{Trc}_Ru = 0$이다. (2)의 증명의 영 연장을 $E$ 대신 연결인 열린집합 $\{r > R_1\}$에서 하면, 그곳에서는 계수가 $1$이므로 $u$는 $r > R_1$에서 $0$이다.
:::

## 예시와 반례

:::example[단단한 공을 둘러싸기]
$D = B(0, a)$가 단단한 공이고 평면파 $e^{ik\langle x, d \rangle}$가 들어온다고 합시다. [[scattering-by-a-hard-sphere|단단한 공에 의한 산란]]의 산란파는 표면까지 매끄럽고 $h = -\partial_\nu e^{ik\langle x, d \rangle}$로 (4)의 조건을 만족합니다. 그러므로 $a$보다 큰 어떤 $R$에서든 잘라 낸 문제의 해는 그 급수를 $a < r < R$로 제한한 것입니다.

$a = 1$, $k = 1$에서 차수마다 반지름 방향의 문제를 $4000$개의 구간으로 나누어 유한요소로 풀어 보면, $n = 0, 1, 2$와 $R = 1.5, 2, 4, 8$에서 표면의 값이 급수의 값과 상대 오차 $2 \times 10^{-6}$ 안에서 같습니다.
:::

:::example[파수를 드러낸 꼴을 쓰는 법]
부분공간 $W \subseteq V_R$에서 $a_R(u_W, w) = F(w)$를 푸는 어림의 오차를 $k$로 적으려면 형식의 상수가 $k$에 어떻게 따르는지 알아야 합니다. (1)의 (ii)는 노름 $\lVert \cdot \rVert_k$를 쓰면 유계의 상수 $C_1$과 $\lVert w \rVert_k^2$의 계수 $1$이 $k$에 상관없고, 나쁜 항 $2k^2\lVert w \rVert^2$에만 $k$가 남는다는 말입니다.

모르는 것이 둘째 자리에 있는 문제, 곧 모든 $v \in V_R$에서 $a_R(v, z) = \langle v, g \rangle$인 $z$를 찾는 문제도 새로 풀 필요가 없습니다. (1)의 (iii)에 의해 $\overline{z}$는 $F(v) = \langle \overline{g}, v \rangle$인 본래의 문제의 해입니다.

(2)의 상수 $C$가 $k$가 커질 때 어떻게 자라는지는 여기서 증명하지 않습니다.
:::

:::counterexample[DtN 대신 ik 를 쓰면 구면이 보인다]
구면의 조건을 $\partial_ru = iku$로 바꾸어도 문제는 잘 풀립니다. 그러나 (3)의 (iii)이 깨집니다. 위의 단단한 공에서 $n = 0$인 성분의 표면의 값은 $k = 1$일 때 $R = 2$이면 약 $29\%$, $R = 8$이면 약 $9\%$ 틀립니다. 답이 구면의 자리에 따라 달라지므로 그것은 바깥 문제의 해가 아닙니다.
:::

:::counterexample[E 가 연결이 아니면 유일성이 깨진다]
$D$가 두 구면 사이의 껍질 $\{a < r < b\}$이면 $E$는 안쪽 공 $B(0, a)$와 바깥으로 나뉩니다. 부드러운 벽이고 $ka = \pi$이면 안쪽에서 $\frac{\sin(kr)}{r}$, 바깥쪽에서 $0$인 함수는 $0$이 아니면서 모든 $v$에서 $a_R(u, v) = 0$입니다. (2)의 증명에서 바깥의 $0$이 안쪽까지 건너오지 못하는 것입니다.
:::

:::counterexample[벽이 에너지를 내놓으면 유일성이 깨진다]
$D = B(0, a)$이고 $\beta = -1 - \frac{i}{ka}$이면 $\operatorname{Re}\beta < 0$입니다. $u = \frac{e^{ikr}}{r}$는 $r = a$에서 $\partial_ru = (ik - \frac1a)u = -ik\beta u$를 만족하는 방사하는 해이므로, 자료가 $0$인 문제에 $0$이 아닌 해가 있습니다.
:::

## 확인 질문

:::check[임피던스 벽의 항 앞의 부호가 −ik 인 까닭은 무엇인가요?]
$\Omega_R$의 바깥쪽 법벡터는 $\partial D$에서 $-\nu$입니다. 부분적분의 경계항은 $-\langle \partial_\nu u, v \rangle$이고, $\partial_\nu u = -ik\beta u + h$를 넣으면 $ik\langle \beta u, v \rangle - \langle h, v \rangle$입니다. 앞의 것을 왼쪽으로 옮기면 $-ik\langle \beta u, v \rangle$가 됩니다. 허수부의 부호가 구면의 항과 같아서 둘이 서로 지우지 못합니다.
:::

:::check[이 정리는 단단한 벽에서 산란파가 벽까지 매끄럽다고 말하나요?]
아닙니다. $E$의 안쪽에서는 매끄럽지만 벽까지의 매끄러움은 말하지 않습니다. 그래서 $h$가 매끄러워도 약한 해가 $\partial_\nu U = h$를 점마다 만족하는지는 이 정리에서 나오지 않습니다. 먼 곳의 물리량은 $U$가 매끄러운 큰 구면에서 계산하면 됩니다.
:::
