---
title: 관측기를 쓴 되먹임과 분리 원리
title_en: Observer-based feedback and the separation principle
aliases: [분리 원리, 출력 되먹임, 동적 출력 되먹임, 관측기 되먹임, separation principle, observer-based controller, dynamic output feedback, output stabilization]
kind: theorem
field: control-theory
msc: ["93D15", "93B52"]
level: undergrad
summary: 상태 대신 관측기의 추정값을 되먹임에 넣으면, 전체 계의 고윳값은 상태를 다 알 때의 되먹임의 고윳값과 관측기의 고윳값을 합친 것이다. 그래서 둘을 따로 설계할 수 있고, 출력만 써서 안정하게 만들 수 있는 것은 정확히 안정화가능하고 검출가능할 때이다.
requires: [matrix, stabilizability-and-detectability, controllable-decomposition, luenberger-observer, state-feedback, linear-control-system, stability-of-linear-systems, block-triangular-determinant, determinant-product-and-transpose-over-a-commutative-ring, observability-gramian]
proof: full
sources:
  - ref: nguyen-control-theory-finite-dimensional
    loc: "6절, Theorem 6.1의 둘째 주장, Remark 6.1과 증명 (p.23–24)"
    checked: original
    note: "출처는 두 적분의 어림으로 상태가 지수적으로 0에 간다는 것을 보인다. 이 항목은 블록 행렬의 특성다항식으로 보인다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "7.3절, 식 (7.6) (p.127–129)"
    checked: original
    note: "(1)의 블록 행렬과 특성다항식의 인수분해는 출처의 것과 같은 꼴이다. 출처는 되먹임과 관측기의 이득의 부호가 이 항목과 반대이고 오차도 부호를 바꾼 것이다. 출처는 이 원리가 안정성과 고윳값에 대한 말일 뿐이라는 주의도 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$, $p$는 자연수이고 $A$는 $n \times n$, $B$는 $n \times m$, $C$는 $p \times n$ [[matrix|실행렬]]이다. $K$는 $m \times n$, $L$은 $n \times p$ 실행렬이다. 후르비츠 행렬, 안정화가능, 검출가능은 [[stabilizability-and-detectability|안정화가능성과 검출가능성]]의 것이고 $p_M = \det(XI_k - M)$은 [[controllable-decomposition|제어가능한 부분의 분해]]의 모닉 다항식이다.

**관측기를 쓴 되먹임.** 계 $x' = Ax + Bu$, $y = Cx$에 [[luenberger-observer|루엔버거 관측기]]의 방정식을 붙이고, [[state-feedback|상태 되먹임]]의 $x$를 추정값 $z$로 바꾸어 $u = Kz + v$로 둔다. $v$는 새 제어이다. 전체는
$$
\begin{aligned}
x' &= Ax + BKz + Bv, \\
z' &= -LCx \\
&\quad + (A + LC + BK)z + Bv
\end{aligned}
$$
이고, 상태가 $(x, z) \in \mathbb{R}^{2n}$인 [[linear-control-system|선형 제어계]]이다.

**동적 출력 되먹임.** $\ell \ge 0$이 정수이고 $F$는 $\ell \times \ell$, $G$는 $\ell \times p$, $H$는 $m \times \ell$, $J$는 $m \times p$ 실행렬이라 하자. $z' = Fz + Gy$, $u = Hz + Jy$로 정한 입력을 **동적 출력 되먹임**(dynamic output feedback)이라 한다. $\ell = 0$이면 $z$가 없고 $u = Jy$이다. 이때 $(x, z) \in \mathbb{R}^{n + \ell}$은 $x$와 $z$의 방정식을 합친 $w' = Sw$를 따르고
$$
S = \begin{pmatrix} A + BJC & BH \\ GC & F \end{pmatrix}
$$
이다. $\ell = 0$이면 $S = A + BJC$이다. $S$가 후르비츠 행렬이면 이 되먹임이 $(A, B, C)$를 **안정하게 한다**고 한다.

다음이 성립한다.

1. (분리 원리) 관측기를 쓴 되먹임에서 $e = z - x$로 두면
   $$
   \begin{aligned}
   x' &= (A + BK)x + BKe + Bv, \\
   e' &= (A + LC)e
   \end{aligned}
   $$
   이다. 전체 계의 행렬
   $$
   N = \begin{pmatrix} A & BK \\ -LC & A + LC + BK \end{pmatrix}
   $$
   에 대하여 $p_N = p_{A+BK}\,p_{A+LC}$이다. $v = 0$일 때 모든 처음 상태 $(x_0, z_0)$에서 $(x(t), z(t))$가 $0$으로 수렴하는 것은 정확히 $A + BK$와 $A + LC$가 모두 후르비츠 행렬일 때이다.
2. (출력만으로 안정하게 하기) $(A, B, C)$를 안정하게 하는 동적 출력 되먹임이 있는 것은 정확히 $(A, B)$가 안정화가능하고 $(A, C)$가 검출가능할 때이다. 이때 $\ell = n$인 것을 잡을 수 있다.
:::

:::english
Let $A$, $B$, $C$, $K$, $L$ be real matrices of sizes $n \times n$, $n \times m$, $p \times n$, $m \times n$, $n \times p$. Put $u = Kz + v$, where $z$ follows the observer equation; the whole is a linear control system with state $(x, z) \in \mathbb{R}^{2n}$. More generally, for an integer $\ell \ge 0$ and real matrices $F, G, H, J$ of sizes $\ell \times \ell$, $\ell \times p$, $m \times \ell$, $m \times p$, the input given by $z' = Fz + Gy$, $u = Hz + Jy$ is a **dynamic output feedback**; it makes $(x, z)$ follow $w' = Sw$ with $S$ having block rows $(A + BJC \;\; BH)$ and $(GC \;\; F)$. It **stabilizes** $(A, B, C)$ if $S$ is a Hurwitz matrix.

1. (Separation principle) With $e = z - x$, observer-based feedback gives $x' = (A + BK)x + BKe + Bv$ and $e' = (A + LC)e$. The matrix $N$ of the whole system satisfies $p_N = p_{A+BK}\,p_{A+LC}$. For $v = 0$, $(x(t), z(t)) \to 0$ for all initial states exactly when $A + BK$ and $A + LC$ are both Hurwitz matrices.
2. (Stabilization by the output alone) A dynamic output feedback that stabilizes $(A, B, C)$ exists exactly when $(A, B)$ is stabilizable and $(A, C)$ is detectable. In that case $\ell = n$ can be taken.
:::

## 직관

안개 속에서 배를 모는 선장은 지금의 자리를 정확히 모릅니다. 항해사가 등대의 불빛을 보고 자리를 추정하면, 선장은 그 추정한 자리가 진짜라고 여기고 키를 돌립니다. 항해사의 추정이 점점 맞아 간다면 이렇게 해도 배는 항구에 닿을까요? (1)은 선형계에서 그렇다고 답합니다.

까닭은 추정 오차가 선장의 결정에 영향을 받지 않는다는 데 있습니다. $e' = (A + LC)e$에는 $x$도 $K$도 나오지 않습니다. 그래서 오차는 제 빠르기로 $0$에 가고, 상태의 방정식에는 사라져 가는 방해 $BKe$가 더해질 뿐입니다. 선장은 자리를 정확히 안다고 치고 키를 돌리는 법을 정하고, 항해사는 선장이 무엇을 할지 모르는 채 추정하는 법을 정하면 됩니다. 이것이 분리 원리라는 이름의 뜻입니다.

(2)는 이 방법이 할 수 있는 것을 다 한다고 말합니다. 관측기를 쓴 되먹임으로 안정하게 할 수 없는 계는, 출력을 받아 움직이는 위의 꼴의 어떤 장치로도 안정하게 할 수 없습니다.

## 증명

:::idea
$(x, z)$ 대신 $(x, e)$를 좌표로 쓰면 행렬이 블록 위삼각행렬이 된다. (2)의 거꾸로의 방향은 처음 상태를 잘 골라 본다. $z(0) = 0$으로 두면 임의의 $x_0$을 $0$으로 보내는 제어를 얻고, 출력에 보이지 않는 상태에서 출발하면 되먹임이 아무 일도 하지 않는다.
:::

:::hint
$w \in \mathcal{N}(A, C)$일 때 $(w, 0)$에서 출발한 전체 계의 해는 무엇인가?
:::

:::proof
정사각행렬이 후르비츠 행렬인 것은 정확히 그것이 정하는 동차 방정식의 모든 해가 $0$으로 수렴할 때이다([[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)). 이것을 (*)라 하자.

**(1)** $z = x + e$를 넣으면 $x' = Ax + BK(x + e) + Bv$이므로 첫째 식이 나온다. 둘째 식은 루엔버거 관측기의 (1)의 증명에서 $u = Kz + v$로 둔 것이다. 직접 빼도 $z' - x' = -LCx + (A + LC)z - Ax = (A + LC)e$이다. $(x, z)$의 좌표를 $(x, e)$로 바꾸는 행렬은
$$
\begin{aligned}
Q &= \begin{pmatrix} I_n & O \\ I_n & I_n \end{pmatrix}, \\
Q^{-1} &= \begin{pmatrix} I_n & O \\ -I_n & I_n \end{pmatrix}
\end{aligned}
$$
이고 $(x, z) = Q(x, e)$이다. $Q^{-1}NQ$를 블록으로 곱하면([[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (1)의 (iii))
$$
\begin{aligned}
&NQ \\
&= \begin{pmatrix} A + BK & BK \\ A + BK & A + LC + BK \end{pmatrix}, \\
&Q^{-1}NQ \\
&= \begin{pmatrix} A + BK & BK \\ O & A + LC \end{pmatrix}
\end{aligned}
$$
이다. [[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (6)과 (8)에 의해 $p_N = p_{A+BK}\,p_{A+LC}$이다. $p_N$의 복소수 근은 정확히 두 인수의 복소수 근이므로, $N$이 후르비츠 행렬인 것은 정확히 $A + BK$와 $A + LC$가 모두 그럴 때이다. (*)를 $N$에 쓰면 마지막 문장이 나온다.

**(2)** $(A, B)$가 안정화가능하고 $(A, C)$가 검출가능하면 $A + BK$와 $A + LC$가 후르비츠 행렬인 $K$, $L$이 있다. $\ell = n$, $F = A + LC + BK$, $G = -L$, $H = K$, $J = O$로 두면 $S = N$이고, (1)에 의해 이것은 후르비츠 행렬이다.

거꾸로 $S$가 후르비츠 행렬이라 하자. $x_0 \in \mathbb{R}^n$이 임의의 벡터이고 $(x(t), z(t))$가 $(x_0, 0)$에서 출발한 $w' = Sw$의 해이면 (*)에 의해 $x(t)$와 $z(t)$는 $0$으로 수렴한다. $u(t) = Hz(t) + JCx(t)$로 두면 $u$는 $[0, \infty)$에서 연속이므로 제어이고, $x' = Ax + Bu$이므로 $x$는 $u$에 대한 $(A, B)$의 궤적이다. 안정화가능성과 검출가능성의 (1)의 (iv)가 성립하므로 $(A, B)$는 안정화가능하다.

또 $w_0 \in \mathcal{N}(A, C)$이면 모든 $t \ge 0$에서 $C\exp(tA)w_0 = 0$이다([[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 (2)의 (i)). $x(t) = \exp(tA)w_0$, $z(t) = 0$으로 두면 $(A + BJC)x(t) = Ax(t) = x'(t)$이고 $GCx(t) = 0 = z'(t)$이므로 이것은 $w' = Sw$의 해이다. (*)에 의해 $\exp(tA)w_0$은 $0$으로 수렴한다. 같은 항목의 (2)의 (iv)가 성립하므로 $(A, C)$는 검출가능하다. $\ell = 0$이면 $z$에 대한 말만 빼면 된다.
:::

## 예시와 반례

:::example[위치만 재며 수레를 세우기]
$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $B = e_2$, $C = \begin{pmatrix} 1 & 0 \end{pmatrix}$에서 $K = \begin{pmatrix} -1 & -2 \end{pmatrix}$은 $p_{A+BK} = (X + 1)^2$을, 성분이 $-4$, $-4$인 $L$은 $p_{A+LC} = (X + 2)^2$을 줍니다. 둘을 합친 계의 특성다항식은 $(X + 1)^2(X + 2)^2$입니다. 상태 $x$와 추정값 $z$는 어떤 처음 값에서도 함께 $0$으로 갑니다.
:::

:::counterexample[출력에 상수만 곱해서는 모자랄 수 있다]
같은 계에 $\ell = 0$인 되먹임 $u = jy$를 넣으면 $S = \begin{pmatrix} 0 & 1 \\ j & 0 \end{pmatrix}$이고 $p_S = X^2 - j$입니다. 두 복소수 근의 합이 $0$이므로 두 실수부가 모두 음수일 수 없습니다. 이 계는 제어가능하고 관측가능하지만, 안정하게 하려면 과거의 출력을 기억하는 상태 $z$가 필요합니다. (2)의 $\ell = n$은 넉넉한 크기이고 언제나 가장 작은 크기인 것은 아닙니다.
:::

:::counterexample[계를 잘못 알면 분리되지 않는다]
$n = m = p = 1$이고 $A = (1)$, $B = (1)$, $C = (1)$이라 믿고 $K = (-2)$, $L = (-2)$로 설계합시다. 그러면 $A + BK = A + LC = (-1)$입니다. 그런데 실제의 $A$가 $(5)$이면, 관측기는 그대로이므로 전체 행렬은 $\begin{pmatrix} 5 & -2 \\ 2 & -3 \end{pmatrix}$이 됩니다. 대각합이 $2$이므로 근의 합이 양수이고 안정하지 않습니다. 오차의 방정식에서 $x$가 지워지는 것은 관측기가 실제의 $A$, $B$, $C$를 쓸 때의 일입니다.
:::

## 확인 질문

:::check[(1)의 마지막 문장에서 관측기의 고윳값이 되먹임의 고윳값보다 느려도 상태는 $0$으로 가는가?]
그렇습니다. 두 행렬이 모두 후르비츠 행렬이기만 하면 됩니다. 다만 $x$의 방정식에 $BKe$가 들어 있으므로, 오차가 천천히 사라지면 상태도 그만큼 천천히 $0$으로 갈 수 있습니다.
:::

:::check[처음 추정이 정확하면, 곧 $z_0 = x_0$이면 관측기를 쓴 되먹임과 상태 되먹임은 어떻게 다른가?]
다르지 않습니다. $e(t) = 0$이므로 $z = x$이고 $x' = (A + BK)x + Bv$입니다. 둘의 차이는 처음 추정이 틀린 만큼만 생깁니다.
:::
