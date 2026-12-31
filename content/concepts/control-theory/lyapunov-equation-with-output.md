---
title: 출력이 있는 랴푸노프 방정식
title_en: The Lyapunov Equation with an Output
aliases: [관측가능성과 랴푸노프 방정식, Lyapunov equation with output, observability and Lyapunov equation]
kind: theorem
field: control-theory
msc: ["93D05", "93B07", "15A24"]
level: undergrad
summary: 우변이 CᵀC처럼 양의 준정부호이기만 해도, 출력 C로 불안정한 움직임을 볼 수 있으면 랴푸노프 방정식의 양의 준정부호인 해가 안정성을 보장한다. 관측가능하면 그 해는 양의 정부호이다.
requires: [lyapunov-equation, stabilizability-and-detectability, observability, observability-gramian, duality-of-controllability-and-observability, kalman-rank-condition, positive-definite-matrix, eigenvalues-of-complexified-real-matrix, piecewise-c1-function, comparison-test-for-improper-integrals]
proof: full
sources:
  - ref: nguyen-control-theory-finite-dimensional
    loc: "5절 Stability, Theorem 5.2의 i)와 그 증명, pp.19–20; 10절 Stabilization via Gramian operators, 식 (10.1)–(10.2), p.44"
    checked: original
    note: "출처는 (A, C)가 관측가능하고 우변이 −CᵀC인 방정식에 양의 준정부호인 해가 있으면 A가 안정하다고 적는다. 이 항목의 (3)의 한 방향이다. 출처는 순허수인 고윳값에서 주기해를 만들어 증명하고, 이 항목은 고유벡터에 이차형식을 넣는다. 이 항목의 (2)는 관측가능을 검출가능으로 약하게 한 것이다. 출처의 증명은 그 해가 양의 정부호라는 것도 관측가능성에서 얻는다(p.19). (5)의 적분과 같은 꼴의 적분이 10절에 있다. 출처는 A 자리에 −(A + λI)를 넣은 적분으로 행렬을 정하고 그것이 만족하는 방정식 (10.2)를 계산한다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "4.2절 Lyapunov's direct method, p.73; 4.4절 Stability of linear state space models, 식 (4.7)과 Theorem 4.6, pp.77–78"
    checked: original
    note: "4.4절은 우변이 양의 정부호인 경우이다. 예시 '속력에만 비례하는 마찰'은 4.2절의 판데르폴 진동자(p.73)와 같은 발상이다. 출처에서도 V = |x|²/2 의 도함수가 −(1 − x₁²)x₂² 이어서, 속력에 해당하는 x₂ 가 0 인 점에서는 줄어들지 않는다. 출처는 그다음에 함수를 고쳐 점근 안정을 보인다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$, $p$는 자연수이고 $A$는 $n \times n$, $B$는 $n \times m$, $C$는 $p \times n$ 실행렬이다. [[observability|관측가능]]과 [[stabilizability-and-detectability|후르비츠 행렬, 안정화가능, 검출가능]]은 그 항목들의 것이다. $\mathcal{N}$은 $(A, C)$의 [[observability-gramian|관측할 수 없는 부분공간]], 곧 모든 $t \ge 0$에서 $C\exp(tA)x = 0$인 $x \in \mathbb{R}^n$ 전체의 집합이다. [[positive-definite-matrix|양의 정부호와 양의 준정부호]]는 대칭행렬에만 쓴다.

1. (불안정한 고유벡터) $P$와 $S$가 $n \times n$ 양의 준정부호 행렬이고 $A^TP + PA = -S$라 하자. $\lambda \in \mathbb{C}$, $v \in \mathbb{C}^n$이 $Av = \lambda v$, $\operatorname{Re}\lambda \ge 0$을 만족하면 $Sv = 0$이다. $S = C^TC$이면 $Cv = 0$이다.
2. (검출가능) $(A, C)$가 검출가능하고, $P$가 양의 준정부호이며 $A^TP + PA = -C^TC$이면 $A$는 후르비츠 행렬이다.
3. (관측가능) $(A, C)$가 관측가능하면 다음 세 조건은 서로 같다.
   - (i) $A$는 후르비츠 행렬이다.
   - (ii) $A^TP + PA = -C^TC$이고 양의 정부호인 $P$가 있다.
   - (iii) $A^TP + PA = -C^TC$이고 양의 준정부호인 $P$가 있다.
4. (해와 그 핵) $A$가 후르비츠 행렬이면 $A^TP + PA = -C^TC$의 하나뿐인 해 $P$는 양의 준정부호이고, 모든 $x \in \mathbb{R}^n$에서
   $$
   \langle Px, x \rangle = \int_0^\infty \lVert C\exp(tA)x \rVert^2\,dt
   $$
   이다. $\operatorname{Ker}P = \mathcal{N}$이다. 따라서 $P$가 양의 정부호인 것은 정확히 $(A, C)$가 관측가능할 때이다.
5. (입력의 꼴) (2)–(4)에서 $A$, $C$를 $A^T$, $B^T$로 바꾸면 다음을 얻는다. $(A, B)$가 안정화가능하고 $P$가 양의 준정부호이며 $AP + PA^T = -BB^T$이면 $A$는 후르비츠 행렬이다. $A$가 후르비츠 행렬이면 이 방정식의 하나뿐인 해는
   $$
   \begin{aligned}
   &P \\
   &= \int_0^\infty \exp(tA)BB^T \\
   &\qquad\quad \cdot \exp(tA^T)\,dt
   \end{aligned}
   $$
   이고, 이것이 양의 정부호인 것은 정확히 $(A, B)$가 [[kalman-rank-condition|제어가능]]할 때이다.
:::

:::english
Let $n, m, p$ be natural numbers and let $A$, $B$, $C$ be real matrices of sizes $n \times n$, $n \times m$, $p \times n$. Let $\mathcal{N}$ be the unobservable subspace of $(A, C)$, that is, the set of $x \in \mathbb{R}^n$ with $C\exp(tA)x = 0$ for all $t \ge 0$.

1. Let $P$ and $S$ be positive semidefinite $n \times n$ matrices with $A^TP + PA = -S$. If $\lambda \in \mathbb{C}$ and $v \in \mathbb{C}^n$ satisfy $Av = \lambda v$ and $\operatorname{Re}\lambda \ge 0$, then $Sv = 0$. If $S = C^TC$, then $Cv = 0$.
2. If $(A, C)$ is detectable, $P$ is positive semidefinite and $A^TP + PA = -C^TC$, then $A$ is Hurwitz.
3. If $(A, C)$ is observable, the following are equivalent: (i) $A$ is Hurwitz; (ii) $A^TP + PA = -C^TC$ for some positive definite $P$; (iii) $A^TP + PA = -C^TC$ for some positive semidefinite $P$.
4. If $A$ is Hurwitz, the unique solution $P$ of $A^TP + PA = -C^TC$ is positive semidefinite, $\langle Px, x \rangle = \int_0^\infty \lVert C\exp(tA)x \rVert^2\,dt$ for all $x \in \mathbb{R}^n$, and $\operatorname{Ker}P = \mathcal{N}$. Hence $P$ is positive definite if and only if $(A, C)$ is observable.
5. Replacing $A$, $C$ by $A^T$, $B^T$ in (2)–(4) gives the following. If $(A, B)$ is stabilizable, $P$ is positive semidefinite and $AP + PA^T = -BB^T$, then $A$ is Hurwitz. If $A$ is Hurwitz, the unique solution of this equation is $P = \int_0^\infty \exp(tA)BB^T\exp(tA^T)\,dt$, and it is positive definite if and only if $(A, B)$ is controllable.
:::

## 직관

마찰이 있는 진동자를 생각해 봅시다. 에너지는 줄어들지만, 에너지가 줄어드는 속도는 자리가 아니라 속력에만 달려 있습니다. 속력이 $0$인 순간에는 에너지가 줄지 않습니다. 그래서 줄어드는 속도를 적은 이차형식은 양의 준정부호일 뿐 양의 정부호가 아니고, [[lyapunov-equation|랴푸노프 방정식]]의 판정을 그대로 쓸 수 없습니다.

그래도 진동자는 멈춥니다. 속력이 계속 $0$이면서 자리가 $0$이 아닌 운동은 없기 때문입니다. 곧 줄어드는 양을 하나의 출력 $y = Cx$로 보았을 때, 출력이 계속 $0$인 운동은 가만히 있는 것뿐입니다. 이것이 관측가능성입니다.

필요한 것은 그보다도 약합니다. 출력에 보이지 않는 운동이 있어도 그것이 저절로 $0$으로 가면 괜찮습니다. 걱정할 것은 자라거나 버티는 운동이 출력에 보이지 않는 경우이고, 검출가능하다는 말이 그런 일이 없다는 뜻입니다. (1)은 양의 준정부호인 해 $P$가 있으면 자라거나 버티는 운동은 모두 출력에 보이지 않아야 한다는 말입니다. 둘을 합치면 그런 운동이 아예 없습니다.

## 증명

:::idea
$Av = \lambda v$이고 $\operatorname{Re}\lambda \ge 0$이면 등식 $2(\operatorname{Re}\lambda)v^*Pv = -v^*Sv$의 왼쪽은 $0$ 이상, 오른쪽은 $0$ 이하이다.
:::

:::hint
(4)에서는 $\langle Px, x \rangle = 0$일 때 적분 안의 함수가 어떻게 되는지 보십시오.
:::

:::proof
**(1)** [[lyapunov-equation|랴푸노프 방정식]]의 (5)에 의해 $2(\operatorname{Re}\lambda)\,v^*Pv = -v^*Sv$이다. $a$, $b \in \mathbb{R}^n$에 대하여 $v = a + ib$로 쓰면 같은 번호에 의해 $v^*Pv \ge 0$이고 $v^*Sv = \langle Sa, a \rangle + \langle Sb, b \rangle \ge 0$이다. 왼쪽은 $0$ 이상이고 오른쪽은 $0$ 이하이므로 $\langle Sa, a \rangle = \langle Sb, b \rangle = 0$이다. $S$가 양의 준정부호이므로 [[positive-definite-matrix|양의 정부호 행렬]]의 (5)의 (ii)에 의해 $Sa = Sb = 0$이고 $Sv = 0$이다. $S = C^TC$이면 $\lVert Ca \rVert^2 = \langle C^TCa, a \rangle = 0$이고 $\lVert Cb \rVert^2 = 0$이므로 $Cv = 0$이다.

**(2)** $\lambda$를 $A$의 특성다항식의 복소수 근이라 하고 $\operatorname{Re}\lambda \ge 0$이라 하자. $Av = \lambda v$인 $v \in \mathbb{C}^n$, $v \ne 0$이 있다([[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (2)). $C^TC$는 양의 준정부호이므로(양의 정부호 행렬의 (9)) (1)에 의해 $Cv = 0$이다. 이것은 검출가능하다는 가정에 어긋난다([[stabilizability-and-detectability|안정화가능성과 검출가능성]]의 (2)의 (iii)). 따라서 모든 근의 실수부가 음수이다.

**(4)** 랴푸노프 방정식의 (1), (2)를 $Q = C^TC$에 쓰면 해가 하나 있고 양의 준정부호이며, $\langle C^TC\exp(tA)x, \exp(tA)x \rangle = \lVert C\exp(tA)x \rVert^2$이므로 적은 식이 성립한다. $x \in \mathcal{N}$이면 피적분함수가 $0$이므로 $\langle Px, x \rangle = 0$이고 양의 정부호 행렬의 (5)의 (ii)에 의해 $Px = 0$이다. 거꾸로 $Px = 0$이라 하자. $T > 0$이면 피적분함수가 $0$ 이상이므로
$$
\begin{aligned}
0 &\le \int_0^T \lVert C\exp(tA)x \rVert^2\,dt \\
&\le \langle Px, x \rangle = 0
\end{aligned}
$$
이다. 피적분함수는 연속이므로 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (4)에 의해 $[0, T]$에서 $C\exp(tA)x = 0$이다. $T$는 임의의 양수이므로 $x \in \mathcal{N}$이다([[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 (2)의 (i)). $P$가 양의 정부호인 것은 정확히 $\operatorname{Ker}P = \{0\}$일 때이고(양의 정부호 행렬의 (5)), 이것은 $\mathcal{N} = \{0\}$, 곧 $(A, C)$가 관측가능하다는 것과 같다([[observability|관측가능성]]의 (2)).

**(3)** (i)이면 (4)에 의해 (ii)이다. (ii)이면 (iii)이다. (iii)을 가정하자. 관측가능하면 검출가능하므로(안정화가능성과 검출가능성의 (3)) (2)에 의해 (i)이다.

**(5)** $A^T$와 $A$는 특성다항식이 같으므로 함께 후르비츠 행렬이다. $(A, B)$가 안정화가능한 것은 $(A^T, B^T)$가 검출가능한 것과 같고(안정화가능성과 검출가능성의 (2)의 (ii)), $(A, B)$가 제어가능한 것은 $(A^T, B^T)$가 관측가능한 것과 같다([[duality-of-controllability-and-observability|제어가능성과 관측가능성의 쌍대성]]의 (2)). 따라서 (2)와 (4)를 $A^T$, $B^T$에 쓰면 된다. 적분의 식은 랴푸노프 방정식의 (1)에 $A$ 대신 $A^T$, $Q$ 대신 $BB^T$를 넣은 것이다.
:::

## 예시와 반례

:::example[속력에만 비례하는 마찰]
$A = \begin{pmatrix} 0 & 1 \\ -4 & -1/2 \end{pmatrix}$, $C = \begin{pmatrix} 0 & 1 \end{pmatrix}$라 합시다. $x_1'' = -4x_1 - x_1'/2$를 자리와 속력으로 적은 것이고, 출력은 속력입니다. $P = \operatorname{diag}(4, 1)$이면
$$
A^TP + PA = \begin{pmatrix} 0 & 0 \\ 0 & -1 \end{pmatrix} = -C^TC
$$
입니다. $\langle Px, x \rangle = 4x_1^2 + x_2^2$은 역학적 에너지의 두 배입니다. $CA = \begin{pmatrix} -4 & -1/2 \end{pmatrix}$이므로 $(A, C)$는 관측가능하고, (3)에 의해 $A$는 후르비츠 행렬입니다. 고윳값을 구할 필요가 없었습니다.
:::

:::counterexample[출력에 보이지 않는 불안정한 성분]
$A = \operatorname{diag}(-1, 1)$, $C = \begin{pmatrix} 1 & 0 \end{pmatrix}$이면 $P = \operatorname{diag}(1/2, 0)$은 양의 준정부호이고 $A^TP + PA = \operatorname{diag}(-1, 0) = -C^TC$입니다. 그러나 $A$는 고윳값 $1$을 가지므로 후르비츠 행렬이 아닙니다. 고유벡터 $(0, 1)$이 출력에 보이지 않아 $(A, C)$가 검출가능하지 않기 때문에 (2)를 쓸 수 없는 경우입니다.
:::

:::example[검출가능하지만 관측가능하지 않은 경우]
$A = -I_n$, $C = O$이면 $P = O$가 해입니다. $A$는 후르비츠 행렬이고 $(A, C)$는 검출가능하지만, $P$는 양의 정부호가 아닙니다. (4)에 따르면 $\operatorname{Ker}P = \mathcal{N} = \mathbb{R}^n$이어야 하고 실제로 그렇습니다.
:::

## 확인 질문

:::check[$A$가 후르비츠 행렬이고 $C$가 $n \times n$ 가역행렬이면 (4)의 $P$는 늘 양의 정부호인가?]
그렇습니다. $C\exp(0A)x = Cx = 0$이면 $x = 0$이므로 $\mathcal{N} = \{0\}$입니다. 이때 $C^TC$가 양의 정부호이므로 랴푸노프 방정식의 (2)에서도 같은 결론이 나옵니다.
:::

:::check[위의 마찰 예에서 자리를 출력으로 잡으면 $4x_1^2 + x_2^2$이 (3)의 방정식을 만족하는가?]
아닙니다. $C = \begin{pmatrix} 1 & 0 \end{pmatrix}$이면 $C^TC = \operatorname{diag}(1, 0)$인데 $P = \operatorname{diag}(4, 1)$에서 $A^TP + PA = \operatorname{diag}(0, -1)$입니다. $(A, C)$는 이때도 관측가능하므로 방정식의 양의 정부호인 해는 있지만, 다른 행렬입니다.
:::
