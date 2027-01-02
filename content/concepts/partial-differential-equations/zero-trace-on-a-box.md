---
title: 상자에서 경계 자취가 0 인 원소
title_en: Elements with Zero Boundary Trace on a Box
aliases: [경계 자취가 0 인 원소, 자취의 핵, 한 면에서 0 인 원소의 푸앵카레 부등식, zero trace, kernel of the trace operator, Poincaré inequality with one zero face]
kind: theorem
field: partial-differential-equations
msc: ["46E35", "26D10"]
level: undergrad
summary: "상자에서, 시험함수의 극한으로 정한 𝐇¹₀ 는 모든 면의 경계 자취가 0 인 𝐇¹ 의 원소 전체와 같다. 한 면에서만 경계 자취가 0 이어도 원소의 크기는 그 면에 수직인 방향의 약한 도함수로 눌린다. 몇 개의 면을 골라 거기서만 0 이라고 한 공간도 닫힌 부분공간이다."
requires: [slices-and-boundary-trace-on-a-box, sobolev-space-h1, sobolev-space-h1-zero, weak-derivative, restriction-and-zero-extension-in-l2, zero-extension-and-zero-on-a-ball, vanishing-boundary-values-criterion]
proof: full
sources:
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1절, (S7) (p.5)"
    checked: original
    note: "유계 립시츠 영역에서 𝐇¹₀ 가 경계값이 0 인 원소 전체라는 것을 증명 없이 적는다. (1)은 상자에서의 이 사실이고, 경계항이 있는 부분적분으로 영 연장이 𝐇¹ 에 남는다는 것을 보여 증명한다."
  - ref: clason-finite-element-methods
    loc: "Theorem 2.5 뒤의 문단 (p.17)"
    checked: original
    note: "경계 자취가 0 이라는 조건으로 공간을 정하고, 시험함수가 그 공간에서 조밀하다고 적는다. 이 강의는 시험함수의 폐포로 공간을 정하므로 정의와 결론의 자리가 바뀌어 있다."
  - ref: dionne-partial-differential-equations
    loc: "Trace Operators 절의 명제 H0Trace (반공간), sobolev.tex:4570–4577; 정리 H0TraceOmega, sobolev.tex:4713–4720; 명제 sob_w0_trad2, sobolev.tex:4831–4840"
    checked: original
    note: "반공간과, 경계가 고르게 C^k 인 영역에서 H^k_0 이 k 번 미만의 법선 도함수의 경계 자취가 모두 0 인 원소 전체라는 것을 적는다. k = 1 인 경우가 (1)에 해당한다. 마지막 명제는 폐포까지 연속인 함수에서의 같은 판정으로, 확인 질문 '연속함수의 경우 (1)은 무엇을 뜻하는가?'와 같은 내용이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 2$이고 $Q = \{x \in \mathbb{R}^n : \text{모든 } i\text{에서 } a_i < x_i < b_i\}$이며 $\ell_i = b_i - a_i > 0$이라 하자. 단면 $\mathsf{s}^j_tu$와 경계 자취 $\mathsf{s}^j_{a_j}u$, $\mathsf{s}^j_{b_j}u$는 [[slices-and-boundary-trace-on-a-box|상자의 단면과 경계 자취]], $\mathbf{H}^1(Q)$와 그 노름은 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(Q)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]]의 것이고 $\lVert \mathsf{D}u \rVert^2 = \sum_{j=1}^{n}\lVert \mathsf{D}_ju \rVert^2$이다.

1. (경계 자취로 하는 판정) $u \in \mathbf{H}^1(Q)$가 $\mathbf{H}^1_0(Q)$의 원소인 것은 정확히 모든 $j \in \{1, \dots, n\}$에서 $\mathsf{s}^j_{a_j}u = 0$이고 $\mathsf{s}^j_{b_j}u = 0$일 때이다.
2. (한 면에서 $0$인 원소) $u \in \mathbf{H}^1(Q)$이고 $j \in \{1, \dots, n\}$이라 하자. $\mathsf{s}^j_{a_j}u = 0$이거나 $\mathsf{s}^j_{b_j}u = 0$이면
   $$
   \lVert u \rVert \le \frac{\ell_j}{\sqrt2}\lVert \mathsf{D}_ju \rVert
   $$
   이다.
3. (고른 면에서만 $0$인 원소) $\Gamma$가 $2n$개의 면 가운데 몇 개의 집합이고, $\mathbf{H}^1_\Gamma(Q)$가 $\Gamma$의 모든 면에서 경계 자취가 $0$인 $u \in \mathbf{H}^1(Q)$ 전체의 집합이라 하자. $\mathbf{H}^1_\Gamma(Q)$는 $\mathbf{H}^1_0(Q)$를 포함하는 $\mathbf{H}^1(Q)$의 닫힌 부분공간이다. $\Gamma$에 면 $x_j = a_j$나 면 $x_j = b_j$가 들면 모든 $u \in \mathbf{H}^1_\Gamma(Q)$에서
   $$
   \lVert u \rVert_{\mathbf{H}^1}^2 \le \Bigl(1 + \frac{\ell_j^2}{2}\Bigr)\lVert \mathsf{D}u \rVert^2
   $$
   이다.
:::

:::english
Let $n \ge 2$, $Q = \{x \in \mathbb{R}^n : a_i < x_i < b_i \text{ for every } i\}$ and $\ell_i = b_i - a_i > 0$. Slices $\mathsf{s}^j_tu$ and boundary traces $\mathsf{s}^j_{a_j}u$, $\mathsf{s}^j_{b_j}u$ are those of the slice theorem for boxes, and $\lVert \mathsf{D}u \rVert^2 = \sum_{j=1}^{n}\lVert \mathsf{D}_ju \rVert^2$.

1. (Criterion by boundary traces) An element $u \in \mathbf{H}^1(Q)$ lies in $\mathbf{H}^1_0(Q)$ exactly when $\mathsf{s}^j_{a_j}u = 0$ and $\mathsf{s}^j_{b_j}u = 0$ for every $j \in \{1, \dots, n\}$.
2. (Zero on one face) Let $u \in \mathbf{H}^1(Q)$ and $j \in \{1, \dots, n\}$. If $\mathsf{s}^j_{a_j}u = 0$ or $\mathsf{s}^j_{b_j}u = 0$, then
   $$
   \lVert u \rVert \le \frac{\ell_j}{\sqrt2}\lVert \mathsf{D}_ju \rVert.
   $$
3. (Zero on chosen faces only) Let $\Gamma$ be a set of some of the $2n$ faces and $\mathbf{H}^1_\Gamma(Q)$ the set of all $u \in \mathbf{H}^1(Q)$ whose boundary trace is $0$ on every face in $\Gamma$. Then $\mathbf{H}^1_\Gamma(Q)$ is a closed subspace of $\mathbf{H}^1(Q)$ containing $\mathbf{H}^1_0(Q)$. If $\Gamma$ contains the face $x_j = a_j$ or the face $x_j = b_j$, then for every $u \in \mathbf{H}^1_\Gamma(Q)$
   $$
   \lVert u \rVert_{\mathbf{H}^1}^2 \le \Bigl(1 + \frac{\ell_j^2}{2}\Bigr)\lVert \mathsf{D}u \rVert^2.
   $$
:::

## 직관

"경계에서 $0$이다"를 두 가지로 말할 수 있습니다. 하나는 경계 가까이에서 아예 $0$인 매끄러운 함수로 얼마든지 가까이 갈 수 있다는 것이고, 다른 하나는 면으로 다가간 단면의 극한이 $0$이라는 것입니다. 앞의 것은 이 강의의 정의이고 뒤의 것은 눈으로 그리기 쉬운 말입니다. (1)은 상자에서 두 말이 같다고 말합니다.

어려운 쪽은 면에서의 극한만 알고 시험함수를 찾는 쪽입니다. 바깥을 $0$으로 채웠을 때 면에서 뛰는 일이 없으면, 채운 것은 공간 전체에서도 기울기를 갖습니다. 부분적분의 식에서 경계항이 사라지는 것이 바로 뛰지 않는다는 말입니다. 그다음에는 상자를 조금 줄여 넣으면 됩니다.

(2)는 한쪽 벽에만 고정한 선반과 같습니다. 벽에서 거리가 $t$인 곳의 높이는 벽에서 거기까지의 기울기가 쌓인 것이므로 기울기가 작으면 선반 끝에서도 높이가 작습니다. 반대쪽 끝을 묶을 필요는 없습니다.

## 증명

:::idea
(1)에서는 [[slices-and-boundary-trace-on-a-box|상자의 단면과 경계 자취]]의 (3)으로 영 연장의 약한 도함수를 셈하고, 볼록한 영역에서의 판정을 씁니다. (2)에서는 면에서 거리가 $\tau$인 단면의 크기를 $\tau^{1/2}$로 누르고 적분합니다.
:::

:::hint
$\varphi \in C_c^1(\mathbb{R}^n)$을 $Q$로 제한한 것이 주는 원소를 부분적분의 $v$로 잡으십시오.
:::

:::proof
**1의 증명.** $u \in \mathbf{H}^1_0(Q)$이면 상자의 단면과 경계 자취의 (6)의 (iii)에 의해 모든 경계 자취가 $0$이다. 거꾸로 모든 경계 자취가 $0$이라 하자. $\varphi \in C_c^1(\mathbb{R}^n)$이고 $v = J_Q(\varphi|_Q)$라 하면 $v \in \mathbf{H}^1(Q)$이고 $\mathsf{D}_jv = J_Q(\partial_j\varphi|_Q)$이다. 그 (3)의 오른쪽이 $0$이므로, $\operatorname{ext} = \operatorname{ext}_{\mathbb{R}^n}$을 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 것이라 할 때
$$
\begin{aligned}
&\langle \operatorname{ext}u, J_{\mathbb{R}^n}(\partial_j\varphi) \rangle = \langle u, \mathsf{D}_jv \rangle \\
&\ = -\langle \mathsf{D}_ju, v \rangle \\
&\ = -\langle \operatorname{ext}(\mathsf{D}_ju), J_{\mathbb{R}^n}\varphi \rangle
\end{aligned}
$$
이다. 따라서 $\mathsf{D}_j(\operatorname{ext}u) = \operatorname{ext}(\mathsf{D}_ju)$이고 $\operatorname{ext}u \in \mathbf{H}^1(\mathbb{R}^n)$이다. $Q$는 유계 볼록 열린집합이므로 [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (3)에 의해 $u \in \mathbf{H}^1_0(Q)$이다.

**2의 증명.** $\mathsf{s}^j_{a_j}u = 0$이라 하자. 상자의 단면과 경계 자취의 (2)에 의해 $t \in [a_j, b_j]$에서 $\lVert \mathsf{s}^j_tu \rVert^2 \le (t - a_j)\lVert \mathsf{D}_ju \rVert^2$이다. 그 (4)에 의해
$$
\begin{aligned}
\lVert u \rVert^2 &= \int_{a_j}^{b_j}\lVert \mathsf{s}^j_tu \rVert^2\,dt \\
&\le \lVert \mathsf{D}_ju \rVert^2\int_{a_j}^{b_j}(t - a_j)\,dt \\
&= \frac{\ell_j^2}{2}\lVert \mathsf{D}_ju \rVert^2
\end{aligned}
$$
이다. 반대쪽 면에서 $0$이면 $t - a_j$를 $b_j - t$로 바꾼다.

**3의 증명.** 경계 자취는 $\mathbf{H}^1(Q)$에서 연속인 선형사상이므로 $\mathbf{H}^1_\Gamma(Q)$는 닫힌 부분공간 유한 개의 교집합이다. $\Gamma = \emptyset$이면 $\mathbf{H}^1(Q)$ 전체이다. (1)에 의해 $\mathbf{H}^1_0(Q)$를 포함한다. 부등식은 (2)에서 나온다.
:::

## 예시와 반례

:::example[두 면에서만 0 인 함수]
$Q = (0, 1) \times (0, 1)$이고 $f(x) = x_1(1 - x_1)$이라 합시다. 면 $x_1 = 0$과 $x_1 = 1$에서 경계 자취는 $0$이지만 면 $x_2 = 0$에서는 $y(1 - y)$가 주는 원소입니다. 따라서 $J_Qf \notin \mathbf{H}^1_0(Q)$입니다. $\lVert J_Qf \rVert^2 = \frac1{30}$이고 $\lVert \mathsf{D}_1J_Qf \rVert^2 = \frac13$이므로 (2)의 부등식은 $\frac1{30} \le \frac16$입니다.
:::

:::example[한쪽 벽에 고정한 모양]
같은 $Q$에서 $f(x) = \sin(\pi x_1/2)$는 면 $x_1 = 0$에서만 경계 자취가 $0$입니다. $\lVert J_Qf \rVert^2 = \frac12$이고 $\lVert \mathsf{D}_1J_Qf \rVert^2 = \frac{\pi^2}{8}$이므로 $\lVert J_Qf \rVert = \frac2\pi\lVert \mathsf{D}_1J_Qf \rVert$입니다. $\frac2\pi$는 약 $0.637$이고 (2)의 상수 $\frac1{\sqrt2}$은 약 $0.707$입니다.
:::

:::counterexample[어느 면에서도 0 이 아니면]
(2)에서 경계 자취에 관한 가정을 모두 빼면 부등식은 성립하지 않습니다. 상수함수 $1$이 주는 원소는 $\mathsf{D}_j = 0$이지만 $\lVert J_Q1 \rVert^2 = \operatorname{vol}(Q) > 0$입니다.
:::

## 확인 질문

:::check[경계 자취가 x₁ 방향의 두 면에서만 0 이면 (2)를 어느 방향에 쓸 수 있는가?]
$j = 1$에만 쓸 수 있습니다. $f(x) = x_1(1 - x_1)$은 $x_2$에 대하여 상수이므로 $\mathsf{D}_2J_Qf = 0$이고, $j = 2$에서는 부등식이 거짓입니다.
:::

:::check[연속함수의 경우 (1)은 무엇을 뜻하는가?]
$f : \overline{Q} \to \mathbb{R}$가 연속이고 $J_Qf \in \mathbf{H}^1(Q)$이면 경계 자취는 $f$를 면으로 제한한 함수가 주는 원소입니다. 그것이 $0$인 것은 $f$가 면에서 $0$인 것과 같습니다. 따라서 $J_Qf \in \mathbf{H}^1_0(Q)$인 것은 정확히 $f$가 $\partial Q$에서 $0$일 때입니다. 한쪽은 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (1)이 더 일반적인 유계 열린집합에서 말해 줍니다.
:::
