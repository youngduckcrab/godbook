---
title: 안장점 문제와 브레치의 정리
title_en: Saddle Point Problems and Brezzi's Theorem
aliases: [브레치의 정리, 안장점 문제, 혼합 문제, 이산 하한-상한 조건, 포르탱 판정법, 혼합 유한요소의 오차, Brezzi theorem, Brezzi splitting theorem, saddle point problem, mixed problem, discrete inf-sup condition, Fortin criterion]
kind: theorem
field: functional-analysis
msc: ["65N30", "46C05", "35J50"]
level: grad
summary: "제약이 있는 문제를 미지수 둘의 연립방정식으로 쓴 안장점 문제가 언제 하나의 해를 가지는지 증명한다. 제약의 핵 위에서의 강압성과 하한-상한 조건이 있으면 해가 있고 크기가 눌린다. 유한차원 공간으로 어림할 때의 오차와, 하한-상한 조건을 어림 공간으로 옮기는 포르탱의 판정법도 보인다."
requires: [hilbert-space, bounded-linear-operator, riesz-representation-in-hilbert-space, lax-milgram-theorem, divergence-and-the-inf-sup-condition]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "9.1절, 정리 9.1 (pp.66–69); 9.2절, 정리 9.2, 9.3 (pp.69–70), 정리 9.4 (pp.71–72), 따름정리 9.5 (p.72)"
    checked: original
    note: "출처는 반사적 바나흐 공간에서 같은 꼴의 문제를 놓고, 정리 9.1에서 해의 존재와 어림을, 9.2절에서 부분공간으로 어림할 때의 오차와 포르탱의 판정법, 어림 공간의 핵이 원래의 핵에 들 때 첫째 미지수의 오차에서 둘째 미지수의 항이 없어진다는 것을 증명한다. 정리 9.1 의 조건 (i)은 핵 위의 강압성보다 약한 하한-상한 조건이다. 하한-상한 조건의 상수가 격자의 크기에 따르지 않는 것은 포르탱의 사영이 고르게 유계일 때라는 말(p.71)은 둘째 확인 질문의 기준과 이어진다. 이 항목은 실힐베르트 공간으로 좁혀 리스 표현 정리와 랙스–밀그램 정리만으로 다시 증명했고, 상수를 진술에 적었다. (5)는 이 사이트에서 썼다."
  - ref: apel-kempf-linke-merdon-crouzeix-raviart
    loc: "2.3절, 식 (3), (4) (p.6)"
    checked: original
    note: "출처는 스토크스 방정식의 약한 꼴을 같은 두 쌍선형형식의 안장점 문제로 적고 연속 하한-상한 조건을 인용한다. 예 '스토크스 방정식'과 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$X$와 $M$은 실수 위의 [[hilbert-space|힐베르트 공간]]이다. $a : X \times X \to \mathbb{R}$와 $b : X \times M \to \mathbb{R}$는 두 자리 각각에 대하여 선형이고, 실수 $A \ge 0$, $B \ge 0$이 있어 모든 $u, v \in X$와 $q \in M$에서
$$
\begin{aligned}
|a(u, v)| &\le A\lVert u \rVert\lVert v \rVert, \\
|b(v, q)| &\le B\lVert v \rVert\lVert q \rVert
\end{aligned}
$$
라 하자. $a$는 대칭이 아니어도 된다. $\varphi : X \to \mathbb{R}$와 $\psi : M \to \mathbb{R}$는 [[bounded-linear-operator|유계]] 선형 범함수이고 $\lVert \varphi \rVert$, $\lVert \psi \rVert$는 작용소 노름이다.

**안장점 문제.** 다음을 만족하는 $u \in X$와 $p \in M$을 찾는 문제를 **안장점 문제**(saddle point problem)라 한다.
$$
\begin{aligned}
&a(u, v) + b(v, p) = \varphi(v) \\
&\qquad (v \in X), \\
&b(u, q) = \psi(q) \quad (q \in M)
\end{aligned} \qquad (\mathrm{S})
$$

**두 조건.** $V = \{v \in X : \text{모든 } q \in M\text{에서 } b(v, q) = 0\}$으로 둔다.

- (**핵 위의 강압성**) $\alpha > 0$이 있어 모든 $v \in V$에서 $a(v, v) \ge \alpha\lVert v \rVert^2$이다.
- (**하한-상한 조건**) $\beta > 0$이 있어 모든 $q \in M$에서
  $$
  \beta\lVert q \rVert \le \sup_{\lVert v \rVert \le 1}b(v, q)
  $$
  이다. 상한은 $X$의 $v$에 걸친 것이다.

다음이 성립한다.

1. (하한-상한 조건의 다른 꼴) $\beta > 0$이라 하자. 하한-상한 조건이 상수 $\beta$로 성립하는 것은 정확히, 모든 유계 선형 범함수 $\psi : M \to \mathbb{R}$에 대하여 모든 $q$에서 $b(w, q) = \psi(q)$인 $w \in X$가 있고 $\lVert w \rVert \le \beta^{-1}\lVert \psi \rVert$로 고를 수 있을 때이다. 이때 $V^\perp$에 드는 그런 $w$는 정확히 하나이고 그것은 $\lVert w \rVert \le \beta^{-1}\lVert \psi \rVert$를 만족한다. 또 $z \in V^\perp$이면 모든 $v \in X$에서 $b(v, q) = \langle v, z \rangle$인 $q \in M$이 정확히 하나 있고 $\lVert q \rVert \le \beta^{-1}\lVert z \rVert$이다.
2. (**브레치의 정리**) 두 조건이 상수 $\alpha$, $\beta$로 성립하면 (S)의 해 $(u, p)$가 정확히 하나 있고
   $$
   \begin{aligned}
   \lVert u \rVert &\le \frac{\lVert \varphi \rVert}{\alpha} \\
   &\quad + \Bigl(1 + \frac{A}{\alpha}\Bigr)\frac{\lVert \psi \rVert}{\beta}, \\
   \lVert p \rVert &\le \frac{\lVert \varphi \rVert + A\lVert u \rVert}{\beta}
   \end{aligned}
   $$
   이다.
3. (**어림의 오차**) $(u, p)$가 (S)의 해라 하자. $X_h \subseteq X$, $M_h \subseteq M$은 유한차원 부분공간이고, 두 조건이 $X$, $M$, $V$를 $X_h$, $M_h$,
   $$
   \begin{aligned}
   &V_h = \{v \in X_h : \\
   &\quad \text{모든 } q \in M_h\text{에서 } b(v, q) = 0\}
   \end{aligned}
   $$
   으로 바꾸었을 때 상수 $\alpha_h$, $\beta_h$로 성립한다고 하자. $v \in X_h$, $q \in M_h$에 대해서만 (S)를 요구하는 $(u_h, p_h) \in X_h \times M_h$가 정확히 하나 있고, 모든 $v \in X_h$, $q \in M_h$에서
   $$
   \begin{aligned}
   &\lVert u - u_h \rVert \\
   &\ \le \Bigl(1 + \frac{A}{\alpha_h}\Bigr)\Bigl(1 + \frac{B}{\beta_h}\Bigr)\lVert u - v \rVert \\
   &\quad + \frac{B}{\alpha_h}\lVert p - q \rVert, \\
   &\lVert p - p_h \rVert \le \Bigl(1 + \frac{B}{\beta_h}\Bigr)\lVert p - q \rVert \\
   &\quad + \frac{A}{\beta_h}\lVert u - u_h \rVert
   \end{aligned}
   $$
   이다. $V_h \subseteq V$이면 첫 부등식에서 $\lVert p - q \rVert$의 항을 뺄 수 있다.
4. (**포르탱의 판정법**) 하한-상한 조건이 상수 $\beta$로 성립하고, $X_h$, $M_h$가 부분공간이며, $\gamma > 0$과 함수 $\Pi : X \to X_h$가 있어 모든 $v \in X$와 $q \in M_h$에서
   $$
   \begin{aligned}
   b(\Pi v, q) &= b(v, q), \\
   \lVert \Pi v \rVert &\le \gamma\lVert v \rVert
   \end{aligned}
   $$
   라 하자. 그러면 $X_h$, $M_h$에서 하한-상한 조건이 상수 $\beta/\gamma$로 성립한다.
5. (**조건이 깨질 때**) $X_h \subseteq X$, $M_h \subseteq M$이 유한차원 부분공간이라 하자. 모든 $v \in X_h$에서 $b(v, q_0) = 0$인 $0 \ne q_0 \in M_h$가 없으면 어떤 $\beta_h > 0$으로 하한-상한 조건이 성립한다. 그런 $q_0$이 있으면 어떤 $\beta_h > 0$으로도 성립하지 않고, (3)의 유한차원 문제는 $\psi(q_0) \ne 0$이면 해가 없고, 해 $(u_h, p_h)$가 있으면 모든 실수 $t$에서 $(u_h, p_h + tq_0)$도 해이다.
:::

:::english
Let $X$ and $M$ be real Hilbert spaces, and let $a : X \times X \to \mathbb{R}$ and $b : X \times M \to \mathbb{R}$ be linear in each slot with $|a(u, v)| \le A\lVert u \rVert\lVert v \rVert$ and $|b(v, q)| \le B\lVert v \rVert\lVert q \rVert$. The form $a$ need not be symmetric. Let $\varphi$ and $\psi$ be bounded linear functionals on $X$ and $M$, with operator norms $\lVert \varphi \rVert$ and $\lVert \psi \rVert$.

**Saddle point problem.** Find $u \in X$ and $p \in M$ with $a(u, v) + b(v, p) = \varphi(v)$ for all $v \in X$ and $b(u, q) = \psi(q)$ for all $q \in M$. This is problem (S).

**Two conditions.** Put $V = \{v \in X : b(v, q) = 0 \text{ for all } q \in M\}$. *Coercivity on the kernel:* there is $\alpha > 0$ with $a(v, v) \ge \alpha\lVert v \rVert^2$ for all $v \in V$. *Inf-sup condition:* there is $\beta > 0$ with $\beta\lVert q \rVert \le \sup_{\lVert v \rVert \le 1}b(v, q)$ for all $q \in M$.

1. (Another form of the inf-sup condition) For $\beta > 0$, the inf-sup condition holds with constant $\beta$ if and only if for every bounded linear functional $\psi$ on $M$ there is $w \in X$ with $b(w, q) = \psi(q)$ for all $q$ and $\lVert w \rVert \le \beta^{-1}\lVert \psi \rVert$. In that case exactly one such $w$ lies in $V^\perp$, and it satisfies this bound. Moreover, for $z \in V^\perp$ there is exactly one $q \in M$ with $b(v, q) = \langle v, z \rangle$ for all $v \in X$, and $\lVert q \rVert \le \beta^{-1}\lVert z \rVert$.
2. (Brezzi's theorem) If both conditions hold with constants $\alpha$ and $\beta$, then (S) has exactly one solution $(u, p)$, and $\lVert u \rVert \le \alpha^{-1}\lVert \varphi \rVert + (1 + A/\alpha)\beta^{-1}\lVert \psi \rVert$, $\lVert p \rVert \le \beta^{-1}(\lVert \varphi \rVert + A\lVert u \rVert)$.
3. (Error of approximation) Let $(u, p)$ solve (S). Let $X_h \subseteq X$ and $M_h \subseteq M$ be finite-dimensional subspaces for which both conditions hold with constants $\alpha_h$, $\beta_h$, where $V$ is replaced by $V_h = \{v \in X_h : b(v, q) = 0 \text{ for all } q \in M_h\}$. Then there is exactly one $(u_h, p_h) \in X_h \times M_h$ satisfying (S) for $v \in X_h$ and $q \in M_h$, and for all $v \in X_h$, $q \in M_h$ we have $\lVert u - u_h \rVert \le (1 + A/\alpha_h)(1 + B/\beta_h)\lVert u - v \rVert + (B/\alpha_h)\lVert p - q \rVert$ and $\lVert p - p_h \rVert \le (1 + B/\beta_h)\lVert p - q \rVert + (A/\beta_h)\lVert u - u_h \rVert$. If $V_h \subseteq V$, the term with $\lVert p - q \rVert$ can be dropped from the first bound.
4. (Fortin's criterion) Suppose the inf-sup condition holds with constant $\beta$, $X_h$ and $M_h$ are subspaces, and there are $\gamma > 0$ and a map $\Pi : X \to X_h$ with $b(\Pi v, q) = b(v, q)$ and $\lVert \Pi v \rVert \le \gamma\lVert v \rVert$ for all $v \in X$, $q \in M_h$. Then the inf-sup condition holds on $X_h$, $M_h$ with constant $\beta/\gamma$.
5. (When the condition fails) Let $X_h$ and $M_h$ be finite-dimensional subspaces. If no $0 \ne q_0 \in M_h$ satisfies $b(v, q_0) = 0$ for all $v \in X_h$, then the inf-sup condition holds with some $\beta_h > 0$. If such a $q_0$ exists, it holds for no $\beta_h > 0$; the finite-dimensional problem of (3) has no solution when $\psi(q_0) \ne 0$, and if $(u_h, p_h)$ is a solution, so is $(u_h, p_h + tq_0)$ for every real $t$.
:::

## 직관

에너지를 가장 작게 하되 발산이 $0$이라는 제약을 지켜야 하는 문제를 생각합시다. 제약을 지키는 $v$만 모은 공간 $V$에서 풀면 미지수는 속도 하나입니다. 그러나 발산이 정확히 $0$인 어림 함수를 만드는 일은 어렵습니다. 그래서 제약을 방정식으로 따로 적고, 제약을 지키게 미는 힘 $p$를 미지수로 더합니다. 스토크스 방정식에서 이 힘이 압력입니다. $a$가 대칭이고 $a(v, v) \ge 0$이면 해는 $\tfrac12a(v, v) + b(v, q) - \varphi(v) - \psi(q)$를 $v$에 대해서는 가장 작게, $q$에 대해서는 가장 크게 하는 점이라서 안장점이라는 이름이 붙었습니다.

두 조건은 맡은 일이 다릅니다. 핵 위의 강압성은 제약 안에서 속도를 하나로 정합니다. 제약을 어기는 방향에서는 아무것도 요구하지 않습니다. 하한-상한 조건은 모든 압력이 적어도 한 속도를 뚜렷하게 민다는 뜻입니다. 어떤 압력이 아무 속도도 밀지 않으면 방정식에는 그 압력이 보이지 않으므로 압력을 하나로 정할 수 없습니다.

주의할 점은 하한-상한 조건이 부분공간으로 물려지지 않는다는 것입니다. 강압성은 $X$ 전체에서 성립하면 부분공간에서도 저절로 성립합니다. 하한-상한 조건은 $v$가 줄면 상한도 줄기 때문에 깨질 수 있습니다. 속도의 공간을 압력의 공간에 견주어 넉넉하게 잡아야 하는 까닭이 이것입니다. (4)는 그것을 확인하는 가장 흔한 방법입니다. 아무 속도나 어림 공간으로 옮기되 $M_h$의 압력이 느끼는 힘은 그대로 두는 사상을 하나 찾으면 됩니다.

## 증명

:::idea
$b$를 작용소 $\mathsf{R} : X \to M$으로 바꾸면 하한-상한 조건은 수반의 방향 $\mathsf{R}^* : M \to X$가 벡터를 너무 줄이지 않는다는 말이다. 그러면 $\mathsf{R}\mathsf{R}^*$가 강압적이라서 랙스–밀그램 정리로 뒤집힌다. 해는 제약을 맞추는 부분을 $V^\perp$에서, 나머지를 $V$에서 찾고 압력을 마지막에 읽는다.
:::

:::hint
$\langle q, \mathsf{R}v \rangle = b(v, q) = \langle v, \mathsf{R}^*q \rangle$인 $\mathsf{R}$와 $\mathsf{R}^*$를 리스 표현 정리로 만들어라. $\sup_{\lVert v \rVert \le 1}b(v, q) = \lVert \mathsf{R}^*q \rVert$이다.
:::

:::hint
(3)에서 $v \in X_h$를 그대로 견주지 말고, 먼저 $b(z, q) = b(u, q)$가 모든 $q \in M_h$에서 성립하는 $z \in X_h$로 고쳐라. 그러면 $u_h - z \in V_h$이다.
:::

:::proof
**준비.** [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (2)에 의해, $v \in X$마다 모든 $q$에서 $\langle q, \mathsf{R}v \rangle = b(v, q)$인 $\mathsf{R}v \in M$이, $q \in M$마다 모든 $v$에서 $\langle v, \mathsf{R}^*q \rangle = b(v, q)$인 $\mathsf{R}^*q \in X$가 정확히 하나 있다. $\mathsf{R}$와 $\mathsf{R}^*$는 선형이고 $\lVert \mathsf{R}v \rVert \le B\lVert v \rVert$, $\lVert \mathsf{R}^*q \rVert \le B\lVert q \rVert$이다. $V$는 $\mathsf{R}$의 핵이므로 닫힌 부분공간이다. $v \in V$이면 $\langle v, \mathsf{R}^*q \rangle = 0$이므로 $\mathsf{R}^*q \in V^\perp$이다. 또 같은 정리의 (1)에 의해
$$
\sup_{\lVert v \rVert \le 1}b(v, q) = \lVert \mathsf{R}^*q \rVert
$$
이다. $M$ 위의 유계 범함수 $\psi$를 나타내는 벡터를 $g$라 하면 모든 $q$에서 $b(w, q) = \psi(q)$라는 것은 $\mathsf{R}w = g$라는 것이고 $\lVert g \rVert = \lVert \psi \rVert$이다.

**(1).** 하한-상한 조건, 곧 $\beta\lVert q \rVert \le \lVert \mathsf{R}^*q \rVert$가 모든 $q$에서 성립한다고 하자. $(q, q') \to \langle \mathsf{R}^*q, \mathsf{R}^*q' \rangle$는 $M$ 위의 유계 형식이고
$$
\langle \mathsf{R}^*q, \mathsf{R}^*q \rangle \ge \beta^2\lVert q \rVert^2
$$
이므로 강압적이다. [[lax-milgram-theorem|랙스–밀그램 정리]]의 (3)에 의해 모든 $q$에서 $\langle \mathsf{R}^*q, \mathsf{R}^*q' \rangle = \langle q, g \rangle$인 $q' \in M$이 있다. 왼쪽은 $\langle q, \mathsf{R}\mathsf{R}^*q' \rangle$이므로 $w = \mathsf{R}^*q'$은 $\mathsf{R}w = g$이고 $w \in V^\perp$이다. 그리고
$$
\begin{aligned}
\lVert w \rVert^2 &= \langle \mathsf{R}^*q', w \rangle = \langle q', \mathsf{R}w \rangle \\
&\le \lVert q' \rVert\lVert g \rVert \le \beta^{-1}\lVert w \rVert\lVert g \rVert
\end{aligned}
$$
이므로 $\lVert w \rVert \le \beta^{-1}\lVert g \rVert$이다. $V^\perp$의 두 원소가 $\mathsf{R}$로 같은 곳에 가면 그 차는 $V \cap V^\perp$에 들어 $0$이다.

거꾸로 오른쪽 조건이 성립한다고 하자. $q \in M$에 대하여 $g = q$로 두고 $\mathsf{R}w = q$, $\lVert w \rVert \le \beta^{-1}\lVert q \rVert$인 $w$를 잡으면
$$
\begin{aligned}
\lVert q \rVert^2 &= \langle q, \mathsf{R}w \rangle = \langle w, \mathsf{R}^*q \rangle \\
&\le \beta^{-1}\lVert q \rVert\lVert \mathsf{R}^*q \rVert
\end{aligned}
$$
이므로 $\beta\lVert q \rVert \le \lVert \mathsf{R}^*q \rVert$이다.

끝으로 $z \in V^\perp$라 하자. $g = \mathsf{R}z$에 위를 쓰면 $w = \mathsf{R}^*q'$이 $V^\perp$에 들고 $\mathsf{R}w = \mathsf{R}z$이므로 $z = w = \mathsf{R}^*q'$이다. 곧 모든 $v$에서 $b(v, q') = \langle v, z \rangle$이다. $\beta\lVert q' \rVert \le \lVert \mathsf{R}^*q' \rVert = \lVert z \rVert$이고, $\mathsf{R}^*$가 단사이므로 $q'$은 하나뿐이다.

**(2).** (1)에서 $\psi$에 대한 $w \in V^\perp$를 잡는다. $\lVert w \rVert \le \beta^{-1}\lVert \psi \rVert$이다. $V$는 힐베르트 공간이고 $(v, v') \to a(v', v)$는 $V$ 위에서 유계이고 상수 $\alpha$로 강압적이다. 랙스–밀그램 정리의 (3)에 의해 모든 $v \in V$에서
$$
a(u_0, v) = \varphi(v) - a(w, v)
$$
인 $u_0 \in V$가 정확히 하나 있고 $\alpha\lVert u_0 \rVert \le \lVert \varphi \rVert + A\lVert w \rVert$이다. $u = u_0 + w$로 두면 $b(u, q) = \psi(q)$이고
$$
\begin{aligned}
\lVert u \rVert &\le \lVert u_0 \rVert + \lVert w \rVert \\
&\le \frac{\lVert \varphi \rVert}{\alpha} + \Bigl(1 + \frac{A}{\alpha}\Bigr)\lVert w \rVert
\end{aligned}
$$
이다. 범함수 $v \to \varphi(v) - a(u, v)$는 $V$에서 $0$이므로 이것을 나타내는 벡터 $z$는 $V^\perp$에 든다. (1)에 의해 $b(v, p) = \varphi(v) - a(u, v)$가 모든 $v \in X$에서 성립하는 $p$가 정확히 하나 있고 $\lVert p \rVert \le \beta^{-1}\lVert z \rVert$이다. $\lVert z \rVert \le \lVert \varphi \rVert + A\lVert u \rVert$이다.

해 $(u', p')$이 또 있으면 $u' - u \in V$이고, $v \in V$를 넣으면 $b(v, p' - p) = 0$이므로 $a(u' - u, v) = 0$이다. $v = u' - u$로 두면 강압성에 의해 $u' = u$이고, $p'$도 $p$와 같다.

**(3).** 유한차원 부분공간은 완비이므로 (2)를 $X_h$, $M_h$에 쓰면 $(u_h, p_h)$가 정확히 하나 있다. $v \in X_h$, $q \in M_h$라 하자. $q' \to b(u - v, q')$은 $M_h$ 위의 범함수이고 노름이 $B\lVert u - v \rVert$ 이하이다. (1)을 $X_h$, $M_h$에 써서 모든 $q' \in M_h$에서 $b(r, q') = b(u - v, q')$이고 $\lVert r \rVert \le \beta_h^{-1}B\lVert u - v \rVert$인 $r \in X_h$를 잡고 $z = v + r$로 둔다.
$$
\lVert u - z \rVert \le \Bigl(1 + \frac{B}{\beta_h}\Bigr)\lVert u - v \rVert
$$
이고, $q' \in M_h$에서 $b(z, q') = b(u, q') = \psi(q') = b(u_h, q')$이므로 $w = u_h - z$는 $V_h$에 든다. (S)의 첫 식의 두 꼴을 빼면 $a(u_h - u, w) = b(w, p) - b(w, p_h)$이고, $w \in V_h$이므로 이것은 $b(w, p - q)$이다. 따라서
$$
\begin{aligned}
&\alpha_h\lVert w \rVert^2 \\
&\quad \le a(u_h - u, w) + a(u - z, w) \\
&\quad \le B\lVert w \rVert\lVert p - q \rVert \\
&\qquad + A\lVert u - z \rVert\lVert w \rVert
\end{aligned}
$$
이다. $\lVert u - u_h \rVert \le \lVert u - z \rVert + \lVert w \rVert$에 넣으면 첫 부등식이다. $V_h \subseteq V$이면 $b(w, p) = 0 = b(w, p_h)$이므로 $p - q$의 항이 처음부터 없다.

$v' \in X_h$이면 $b(v', p_h - p) = a(u - u_h, v')$이므로
$$
\begin{aligned}
&b(v', p_h - q) \\
&\quad = b(v', p - q) + a(u - u_h, v')
\end{aligned}
$$
이다. $\lVert v' \rVert \le 1$인 $v'$에 걸쳐 상한을 취하면
$$
\begin{aligned}
&\beta_h\lVert p_h - q \rVert \\
&\quad \le B\lVert p - q \rVert + A\lVert u - u_h \rVert
\end{aligned}
$$
이고, 삼각부등식이 둘째 부등식을 준다.

**(4).** $q \in M_h$, $v \in X$, $\lVert v \rVert \le 1$이라 하자. $v' = \gamma^{-1}\Pi v$는 $X_h$에 들고 $\lVert v' \rVert \le 1$이며 $b(v, q) = b(\Pi v, q) = \gamma b(v', q)$이다. $v$에 걸쳐 상한을 취하면 $\beta\lVert q \rVert \le \gamma\sup b(v', q)$이고, 여기서 상한은 $\lVert v' \rVert \le 1$인 $v' \in X_h$에 걸친 것이다.

**(5).** $X_h$, $M_h$에 대한 준비의 작용소를 $\mathsf{R}_h^*$라 하자. 그런 $q_0$이 없다는 것은 $\mathsf{R}_h^* : M_h \to X_h$가 단사라는 뜻이다. $M_h = \{0\}$이면 아무 $\beta_h > 0$이나 된다. $M_h \ne \{0\}$이면 연속함수 $q \to \lVert \mathsf{R}_h^*q \rVert$는 콤팩트 집합 $\{q \in M_h : \lVert q \rVert = 1\}$에서 최솟값을 가지고 그 값은 양수이며, 그것이 $\beta_h$이다. $q_0$이 있으면 $\beta_h\lVert q_0 \rVert \le 0$이어야 하므로 그런 $\beta_h > 0$은 없다. 나머지는 (S)의 둘째 식에 $q = q_0$을 넣고, 첫 식에서 $b(v, p_h + tq_0) = b(v, p_h)$인 것을 보면 된다.
:::

## 예시와 반례

:::example[가장 작은 안장점 문제]
$X = \mathbb{R}^2$, $M = \mathbb{R}$이고 $a(u, v) = u_1v_1 - u_2v_2$, $b(v, q) = v_2q$라 합시다. $a$는 $X$에서 강압적이 아닙니다. $a((0, 1), (0, 1)) = -1$입니다. 그러나 $V = \{(v_1, 0)\}$에서는 $a(v, v) = \lVert v \rVert^2$이므로 $\alpha = 1$이고, $\sup_{\lVert v \rVert \le 1}v_2q = |q|$이므로 $\beta = 1$입니다. $\varphi(v) = f_1v_1 + f_2v_2$, $\psi(q) = gq$이면 (S)는
$$
u_1 = f_1, \quad -u_2 + p = f_2, \quad u_2 = g
$$
이고 해는 $u = (f_1, g)$, $p = f_2 + g$ 하나입니다.
:::

:::example[스토크스 방정식]
$X = \mathbf{H}^1_0(\Omega)^n$에 내적 $\langle \mathsf{D}u, \mathsf{D}v \rangle$를, $M$은 평균이 $0$인 $\mathbf{L}^2(\Omega)$의 원소의 공간을 줍니다. $a(u, v) = \nu\langle \mathsf{D}u, \mathsf{D}v \rangle$, $b(v, q) = -\langle q, \operatorname{div}v \rangle$, $\psi = 0$이면 (S)는 스토크스 방정식의 약한 꼴이고 $A = \alpha = \nu$입니다. $\Omega$가 사슬 영역이면 하한-상한 조건은 [[divergence-and-the-inf-sup-condition|발산의 전사성과 하한-상한 조건]]의 (3)입니다. (2)에서 $\lVert \mathsf{D}u \rVert \le \lVert \varphi \rVert/\nu$이고 $\lVert p \rVert \le 2\lVert \varphi \rVert/\beta$입니다. 압력의 상한에는 $\nu$가 나오지 않습니다.
:::

:::counterexample[속도의 공간이 너무 작을 때]
$X = M = \mathbb{R}^2$이고 $a$는 내적, $b(v, q) = v_1q_1 + v_2q_2$이면 $\beta = 1$입니다. $X_h = \{(s, 0) : s \in \mathbb{R}\}$, $M_h = M$으로 어림하면 $q_0 = (0, 1)$은 모든 $v \in X_h$에서 $b(v, q_0) = 0$입니다. (5)에 의해 유한차원 문제는 $\psi((0, 1)) \ne 0$이면 해가 없고, $0$이면 $p_h$가 하나로 정해지지 않습니다. 원래의 문제는 두 조건을 모두 만족하는데도 그렇습니다.
:::

:::counterexample[하한-상한 조건만으로는 모자란다]
$X = \mathbb{R}^2$, $M = \mathbb{R}$, $b(v, q) = v_2q$, $a = 0$이라 합시다. $\beta = 1$이지만 $V = \{(v_1, 0)\}$에서 $a$는 강압적이 아닙니다. (S)의 첫 식은 $v_2p = f_1v_1 + f_2v_2$이므로 $f_1 \ne 0$이면 해가 없고, $f_1 = 0$이면 $u_1$이 정해지지 않습니다.
:::

## 확인 질문

:::check[$M = \{0\}$이면 (2)는 무엇이 되는가?]
$V = X$이고 하한-상한 조건은 $q = 0$에 대한 $0 \le 0$이라 아무 $\beta$로나 성립합니다. (S)는 모든 $v$에서 $a(u, v) = \varphi(v)$라는 것이고, (2)는 랙스–밀그램 정리의 존재와 $\lVert u \rVert \le \alpha^{-1}\lVert \varphi \rVert$입니다.
:::

:::check[격자를 잘게 할 때 $\beta_h$가 $0$으로 가면 (3)은 무엇을 잃는가?]
격자마다 해는 하나 있지만 상한의 인수 $1 + B/\beta_h$가 한없이 커집니다. $\lVert u - v \rVert$를 작게 만들어도 곱이 작아진다는 보장이 없습니다. 압력의 부등식에서는 $\beta_h^{-1}$이 두 번 곱해질 수 있어 더 나쁩니다. 그래서 $h$에 기대지 않는 양수로 $\beta_h$를 아래에서 누르는 것이 어림 공간을 고르는 기준입니다.
:::
