---
title: 단조 방법의 안정성
title_en: Stability of Monotone Schemes
aliases: [단조 방법, 단조인 유한부피법, monotone scheme, monotone flux, TVD property]
kind: theorem
field: partial-differential-equations
msc: ["65M08", "65M12", "35L65"]
level: grad
summary: 새 값이 세 이웃의 옛 값 각각에 대하여 단조증가인 유한부피법을 단조 방법이라 한다. 이 조건 하나에서 최대 원리, 비교, 두 수치해의 거리가 늘지 않는 것, 전변동이 늘지 않는 것, 시각에 대한 어림이 모두 나온다. 엔트로피 해가 가진 성질을 격자 위에서 되찾은 것이다.
requires: [finite-volume-method, entropy-solution, l1-contraction-for-entropy-solutions, derivative-and-monotonicity, total-variation-on-the-line, telescoping-sum]
proof: full
sources:
  - ref: eymard-gallouet-herbin-finite-volume-methods
    loc: "Definition 21.1 (인쇄 p.136), Remark 21.2, Example 21.1 (p.137), Lemma 21.1 (p.138), Lemma 21.5 (p.144), Corollary 21.1 (p.144–145)"
    checked: original
    note: "출처는 수치 유량의 단조와 조건 k ≤ inf h_i/(g₁ + g₂) 아래에서 최대 원리, 이웃 차의 합, 시각에 대한 합의 어림을 차분의 계수로 증명한다. 이 항목은 점화식의 오른쪽이 세 변수에 각각 단조증가라는 것만 가정하고 (4)를 먼저 증명해 (5)를 얻는다. 출처의 Example 21.1 은 D = h/(2k) 인 본래의 랙스–프리드릭스 방법이 수치 유량의 단조 조건을 만족한다고 적는다. (1)의 (ii), 구간에서의 꼴 (4)의 (i), 그리고 (7)의 2Dr ≤ 1 까지 허락하는 판정은 이 사이트에서 썼다."
  - ref: fjordholm-lye-monotone-schemes
    loc: "Lemma 2 의 증명 끝의 시각에 대한 어림 (p.5), TVD 와 monotone 의 정의 (p.6)"
    checked: original
    note: "이웃한 두 시각의 차의 합을 전변동으로 누른다. 출처의 상수는 립시츠 상수 하나의 두 배이고, 이 항목은 두 변수의 상수를 나누어 합으로 적었다. 출처는 처음 값의 대소가 모든 시각에 지켜지는 것을 monotone 의 정의로 삼는다. 이 항목은 점화식의 오른쪽의 단조로 정의하고 그 성질을 (3)으로 증명한다."
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Traffic_flow 노트북, green light 의 예 (칸 20–23)"
    checked: original
    note: "예시 '초록불: 두 퍼짐 계수의 비교'의 방정식과 초깃값은 출처에서 오른쪽 밀도를 0 으로 둔 것이다. 출처는 정확한 해인 희박파를 구하고, 이 항목은 수치해의 두 걸음을 계산한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$F : \mathbb{R} \to \mathbb{R}$는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 뜻으로 국소 립시츠이다. $h$, $\tau$, 격자비 $r = \tau/h$, $t_n$, 수치 유량 $\mathsf{g}$와 그 첫째, 둘째 립시츠 상수, 격자해와 그 수치해, $\mathbb{Z}$ 위의 합, 상자마다 적분가능과 $\int_{\mathbb{R}}$은 [[finite-volume-method|유한부피법과 CFL 조건]]의 것이다. 단조증가와 단조감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이고 상수함수는 둘 다에 든다. $\operatorname{TV}$는 [[total-variation-on-the-line|함수의 전변동]]의 것이다.

$m \le M$은 실수이고, $\Lambda_1$, $\Lambda_2$는 $[m, M]$에서의 $\mathsf{g}$의 첫째, 둘째 립시츠 상수이다. 실수 $a$, $b$, $c$에 대하여
$$
\begin{aligned}
&\mathcal{H}(a, b, c) \\
&\quad = b - r\bigl(\mathsf{g}(b, c) - \mathsf{g}(a, b)\bigr)
\end{aligned}
$$
로 둔다. 격자해의 점화식은 $u_j^{n+1} = \mathcal{H}(u_{j-1}^n, u_j^n, u_{j+1}^n)$이다.

**단조 방법.** $\mathcal{H}$가 $[m, M]^3$에서 나머지 두 변수를 어떻게 정해 두어도 남은 한 변수에 대하여 단조증가이면, 이 방법이 $[m, M]$에서 **단조**(monotone)라 한다.

다음이 성립한다. (2)–(6)에서는 방법이 $[m, M]$에서 단조이고, $(u_j^n)$과 $(v_j^n)$은 모든 $j$에서 $u_j^0, v_j^0 \in [m, M]$인 격자해라 한다. $j$, $p \le q$는 정수, $n$은 $0$ 이상인 정수이다.

1. (판정)
   - (i) $\mathsf{g}$가 $[m, M]^2$에서 첫째 변수에 대하여 단조증가, 둘째 변수에 대하여 단조감소이고 $r(\Lambda_1 + \Lambda_2) \le 1$이면, 방법은 $[m, M]$에서 단조이다.
   - (ii) 방법이 $[m, M]$에서 단조이면, $\mathsf{g}$는 $[m, M]^2$에서 첫째 변수에 대하여 단조증가, 둘째 변수에 대하여 단조감소이고, $\frac{1}{r}$은 $[m, M]$에서의 $\mathsf{g}$의 첫째 립시츠 상수이자 둘째 립시츠 상수이다.
2. (**최대 원리**) 모든 $j$, $n$에서 $m \le u_j^n \le M$이다.
3. (비교) 모든 $j$에서 $u_j^0 \le v_j^0$이면 모든 $j$, $n$에서 $u_j^n \le v_j^n$이다. 모든 $j$에서 $u_j^0 \le u_{j+1}^0$이면 모든 $j$, $n$에서 $u_j^n \le u_{j+1}^n$이다. 두 문장의 $\le$를 모두 $\ge$로 바꾸어도 된다.
4. (**L¹ 축소**)
   - (i) 다음 부등식이 성립한다.
     $$
     \begin{aligned}
     &\sum_{j=p}^{q} |u_j^{n+1} - v_j^{n+1}| \\
     &\quad \le \sum_{j=p-1}^{q+1} |u_j^n - v_j^n|
     \end{aligned}
     $$
     따라서 $[0, \infty]$에서 $\sum_{j \in \mathbb{Z}} |u_j^{n+1} - v_j^{n+1}| \le \sum_{j \in \mathbb{Z}} |u_j^n - v_j^n|$이다.
   - (ii) $f, g : \mathbb{R} \to [m, M]$이 상자마다 적분가능하고 $u_h$, $v_h$가 초깃값이 $f$, $g$인 수치해이면, 모든 $t \ge 0$에서 $\int_{\mathbb{R}} |u_h(x, t) - v_h(x, t)|\,dx \le \int_{\mathbb{R}} |f - g|$이다.
5. (**전변동이 늘지 않는다**) $[0, \infty]$에서
   $$
   \begin{aligned}
   &\sum_{j \in \mathbb{Z}} |u_{j+1}^{n+1} - u_j^{n+1}| \\
   &\quad \le \sum_{j \in \mathbb{Z}} |u_{j+1}^n - u_j^n|
   \end{aligned}
   $$
   이다. $f : \mathbb{R} \to [m, M]$이 상자마다 적분가능하고 $u_h$가 초깃값이 $f$인 수치해이면 모든 $t \ge 0$에서 $\operatorname{TV}(u_h(\cdot, t)) \le \operatorname{TV}(f)$이다.
6. (**시각에 대한 어림**)
   - (i) 다음 부등식이 성립한다.
     $$
     \begin{aligned}
     &h\sum_{j \in \mathbb{Z}} |u_j^{n+1} - u_j^n| \\
     &\ \le \tau(\Lambda_1 + \Lambda_2) \\
     &\quad \times \sum_{j \in \mathbb{Z}} |u_{j+1}^n - u_j^n|
     \end{aligned}
     $$
   - (ii) $f : \mathbb{R} \to [m, M]$이 상자마다 적분가능하고 $\operatorname{TV}(f) < \infty$이며 $u_h$가 초깃값이 $f$인 수치해이면, $0$ 이상인 모든 $s$, $t$에서
     $$
     \begin{aligned}
     &\int_{\mathbb{R}} |u_h(x, t) - u_h(x, s)|\,dx \\
     &\ \le (\Lambda_1 + \Lambda_2)\operatorname{TV}(f) \\
     &\quad \times \bigl(|t - s| + \tau\bigr)
     \end{aligned}
     $$
     이다. $s$와 $t$가 모두 $\tau$의 정수배이면 오른쪽의 $|t - s| + \tau$를 $|t - s|$로 바꾸어도 된다.
7. (이름이 있는 유량) $\Lambda$가 $[m, M]$에서의 $F$의 립시츠 상수라 하자.
   - (i) $F$가 $[m, M]$에서 단조증가이고 $r\Lambda \le 1$이면 왼쪽 유량의 방법은 $[m, M]$에서 단조이다. 단조감소이면 오른쪽 유량의 방법이 그렇다.
   - (ii) $\Lambda \le 2D \le \frac{1}{r}$이면 $\mathsf{g}_D$의 방법은 $[m, M]$에서 단조이고, $\Lambda_1 = \Lambda_2 = \frac{\Lambda}{2} + D$로 둘 수 있다. 특히 랙스–프리드릭스 유량의 방법은 $r\Lambda \le 1$이면 단조이다.
:::

:::english
$F : \mathbb{R} \to \mathbb{R}$ is locally Lipschitz in the sense of the item on entropy solutions. The notions $h$, $\tau$, the grid ratio $r = \tau/h$, $t_n$, a numerical flux $\mathsf{g}$ with its first and second Lipschitz constants, grid solutions and their numerical solutions, sums over $\mathbb{Z}$, integrability on every box and $\int_{\mathbb{R}}$ are those of the item on the finite volume method. Increasing and decreasing are those of the item on derivatives and monotonicity, and a constant function is both. $\operatorname{TV}$ is that of the item on the total variation.

$m \le M$ are real numbers, and $\Lambda_1$, $\Lambda_2$ are a first and a second Lipschitz constant of $\mathsf{g}$ on $[m, M]$. For real $a$, $b$, $c$ put
$$
\begin{aligned}
&\mathcal{H}(a, b, c) \\
&\quad = b - r\bigl(\mathsf{g}(b, c) - \mathsf{g}(a, b)\bigr).
\end{aligned}
$$
The recursion for a grid solution is $u_j^{n+1} = \mathcal{H}(u_{j-1}^n, u_j^n, u_{j+1}^n)$.

**Monotone scheme.** If on $[m, M]^3$ the function $\mathcal{H}$ is increasing in each variable, however the other two variables are fixed, the scheme is called **monotone** on $[m, M]$.

The following hold. In (2)–(6) the scheme is monotone on $[m, M]$, and $(u_j^n)$ and $(v_j^n)$ are grid solutions with $u_j^0, v_j^0 \in [m, M]$ for every $j$. Here $j$ and $p \le q$ are integers and $n$ is an integer $\ge 0$.

1. (Criterion)
   - (i) If on $[m, M]^2$ the flux $\mathsf{g}$ is increasing in the first variable and decreasing in the second, and $r(\Lambda_1 + \Lambda_2) \le 1$, then the scheme is monotone on $[m, M]$.
   - (ii) If the scheme is monotone on $[m, M]$, then on $[m, M]^2$ the flux $\mathsf{g}$ is increasing in the first variable and decreasing in the second, and $\frac{1}{r}$ is both a first and a second Lipschitz constant of $\mathsf{g}$ on $[m, M]$.
2. (**Maximum principle**) $m \le u_j^n \le M$ for all $j$, $n$.
3. (Comparison) If $u_j^0 \le v_j^0$ for every $j$, then $u_j^n \le v_j^n$ for all $j$, $n$. If $u_j^0 \le u_{j+1}^0$ for every $j$, then $u_j^n \le u_{j+1}^n$ for all $j$, $n$. In both sentences every $\le$ may be replaced by $\ge$.
4. (**L¹ contraction**)
   - (i) The following inequality holds.
     $$
     \begin{aligned}
     &\sum_{j=p}^{q} |u_j^{n+1} - v_j^{n+1}| \\
     &\quad \le \sum_{j=p-1}^{q+1} |u_j^n - v_j^n|
     \end{aligned}
     $$
     Hence $\sum_{j \in \mathbb{Z}} |u_j^{n+1} - v_j^{n+1}| \le \sum_{j \in \mathbb{Z}} |u_j^n - v_j^n|$ in $[0, \infty]$.
   - (ii) If $f, g : \mathbb{R} \to [m, M]$ are integrable on every box and $u_h$, $v_h$ are the numerical solutions with initial values $f$, $g$, then $\int_{\mathbb{R}} |u_h(x, t) - v_h(x, t)|\,dx \le \int_{\mathbb{R}} |f - g|$ for every $t \ge 0$.
5. (**The total variation does not increase**) In $[0, \infty]$,
   $$
   \begin{aligned}
   &\sum_{j \in \mathbb{Z}} |u_{j+1}^{n+1} - u_j^{n+1}| \\
   &\quad \le \sum_{j \in \mathbb{Z}} |u_{j+1}^n - u_j^n|.
   \end{aligned}
   $$
   If $f : \mathbb{R} \to [m, M]$ is integrable on every box and $u_h$ is the numerical solution with initial value $f$, then $\operatorname{TV}(u_h(\cdot, t)) \le \operatorname{TV}(f)$ for every $t \ge 0$.
6. (**Estimate in time**)
   - (i) The following inequality holds.
     $$
     \begin{aligned}
     &h\sum_{j \in \mathbb{Z}} |u_j^{n+1} - u_j^n| \\
     &\ \le \tau(\Lambda_1 + \Lambda_2) \\
     &\quad \times \sum_{j \in \mathbb{Z}} |u_{j+1}^n - u_j^n|
     \end{aligned}
     $$
   - (ii) If $f : \mathbb{R} \to [m, M]$ is integrable on every box, $\operatorname{TV}(f) < \infty$ and $u_h$ is the numerical solution with initial value $f$, then for all $s, t \ge 0$
     $$
     \begin{aligned}
     &\int_{\mathbb{R}} |u_h(x, t) - u_h(x, s)|\,dx \\
     &\ \le (\Lambda_1 + \Lambda_2)\operatorname{TV}(f) \\
     &\quad \times \bigl(|t - s| + \tau\bigr).
     \end{aligned}
     $$
     If $s$ and $t$ are both integer multiples of $\tau$, then $|t - s| + \tau$ on the right may be replaced by $|t - s|$.
7. (Named fluxes) Let $\Lambda$ be a Lipschitz constant of $F$ on $[m, M]$.
   - (i) If $F$ is increasing on $[m, M]$ and $r\Lambda \le 1$, the scheme of the left flux is monotone on $[m, M]$. If $F$ is decreasing there, so is the scheme of the right flux.
   - (ii) If $\Lambda \le 2D \le \frac{1}{r}$, the scheme of $\mathsf{g}_D$ is monotone on $[m, M]$, and we may take $\Lambda_1 = \Lambda_2 = \frac{\Lambda}{2} + D$. In particular the scheme of the Lax–Friedrichs flux is monotone if $r\Lambda \le 1$.
:::

## 직관

여러 사람이 줄지어 서서 걸음마다 자기와 양옆의 점수로 새 점수를 정한다고 합시다. 규칙이 단조라는 것은 누구의 점수가 올라도 그 때문에 새 점수가 내려가는 사람은 없다는 뜻입니다. 이런 규칙에서는 처음부터 모두가 나보다 높던 줄을 따라잡을 수 없습니다. 이것이 비교이고, 나머지 성질은 견줄 상대를 바꾸어 얻습니다. 상수인 줄과 견주면 최대 원리, 한 칸 옮긴 자기 자신과 견주면 전변동의 어림이 나옵니다.

엔트로피 해도 L¹ 축소와 비교의 성질을 가집니다. [[l1-contraction-for-entropy-solutions|엔트로피 해의 L¹ 축소와 유일성]]에서는 그것을 엔트로피 부등식에서 얻었습니다. 여기서는 단조라는 조건 하나가 그 자리를 맡고, 증명은 유한 합의 계산으로 끝납니다.

(1)의 (i)의 조건에는 뜻이 있습니다. $\mathsf{g}(b, c) - \mathsf{g}(a, b)$에서 가운데 값 $b$가 커지면 오른쪽으로 더 많이 나가고 왼쪽에서 더 적게 들어옵니다. 한 걸음에 그렇게 잃는 양이 $b$가 커진 양을 넘지 않아야 새 값이 줄지 않습니다. $r$이 작으면 그렇게 됩니다.

## 증명

:::idea
두 격자해의 칸마다의 최댓값과 최솟값을 점화식에 넣는다. 단조이므로 새 값의 차의 절댓값은 그 둘을 넣은 결과의 차 이하이고, 그 차에서 유량은 더하면 지워진다.
:::

:::hint
$\max(u_j^n, v_j^n) - \min(u_j^n, v_j^n) = |u_j^n - v_j^n|$이다.
:::

:::hint
유한한 구간에서 더하면 양 끝의 유량의 차가 남는다. 단조인 방법에서는 $\mathsf{g}$가 한 변수에 대하여 얼마나 빨리 변할 수 있는지를 $\mathcal{H}$의 둘째 변수에 대한 단조에서 읽어 낸다.
:::

:::proof
**(1).** (i) $\mathcal{H}$는 $a$를 $r\,\mathsf{g}(a, b)$로만, $c$를 $-r\,\mathsf{g}(b, c)$로만 품으므로 $a$와 $c$에 대하여 단조증가이다. $b < b'$이면
$$
\begin{aligned}
&\mathcal{H}(a, b', c) - \mathcal{H}(a, b, c) \\
&= (b' - b) \\
&\quad - r\bigl(\mathsf{g}(b', c) - \mathsf{g}(b, c)\bigr) \\
&\quad - r\bigl(\mathsf{g}(a, b) - \mathsf{g}(a, b')\bigr)
\end{aligned}
$$
이고, 이것은 $\bigl(1 - r\Lambda_1 - r\Lambda_2\bigr)(b' - b) \ge 0$ 이상이다.

(ii) $r > 0$이므로 $\mathcal{H}$가 $a$와 $c$에 대하여 단조증가라는 것은 $\mathsf{g}$가 첫째 변수에 대하여 단조증가, 둘째 변수에 대하여 단조감소라는 것이다. 따라서 $b < b'$일 때 위의 식의 오른쪽에서 $r$이 곱해진 두 괄호는 모두 $0$ 이상이다. 왼쪽이 $0$ 이상이므로 두 괄호에 $r$을 곱한 것의 합이 $b' - b$ 이하이고, 하나씩도 그렇다. 곧
$$
\begin{aligned}
0 \le \mathsf{g}(b', c) - \mathsf{g}(b, c) &\le \tfrac{1}{r}(b' - b), \\
0 \le \mathsf{g}(a, b) - \mathsf{g}(a, b') &\le \tfrac{1}{r}(b' - b)
\end{aligned}
$$
이다.

**(2), (3).** $\mathsf{g}(a, a) = F(a)$이므로 $\mathcal{H}(a, a, a) = a$이다. $n$에서 모든 값이 $[m, M]$에 들면 단조에 의해
$$
\begin{aligned}
m &= \mathcal{H}(m, m, m) \\
&\le u_j^{n+1} \\
&\le \mathcal{H}(M, M, M) = M
\end{aligned}
$$
이므로 귀납으로 (2)가 성립한다. 이제 모든 걸음에서 단조를 쓸 수 있다. 모든 $j$에서 $u_j^n \le v_j^n$이면 변수를 하나씩 바꾸어 $u_j^{n+1} \le v_j^{n+1}$이므로 (3)의 첫 문장이 성립한다. 둘째 문장은 [[finite-volume-method|유한부피법과 CFL 조건]]의 (4)의 (iii)에 의해 격자해인 $v_j^n = u_{j+1}^n$에 첫 문장을 쓴 것이다. 부등호가 반대인 것은 두 격자해의 자리를 바꾼 것이다.

**(4).** (i) $n$을 정하고 $M_j = \max(u_j^n, v_j^n)$, $m_j = \min(u_j^n, v_j^n)$이라 하자. 모두 $[m, M]$의 수이다. 단조에 의해 $u_j^{n+1}$과 $v_j^{n+1}$은 모두 $\mathcal{H}(m_{j-1}, m_j, m_{j+1})$ 이상이고 $\mathcal{H}(M_{j-1}, M_j, M_{j+1})$ 이하이다. 따라서 $d_j = \mathsf{g}(M_j, M_{j+1}) - \mathsf{g}(m_j, m_{j+1})$로 두면
$$
\begin{aligned}
&|u_j^{n+1} - v_j^{n+1}| \\
&\le (M_j - m_j) - r(d_j - d_{j-1})
\end{aligned}
$$
이다. $p \le j \le q$에서 더하면 [[telescoping-sum|망원 합]]으로
$$
\begin{aligned}
&\sum_{j=p}^{q} |u_j^{n+1} - v_j^{n+1}| \\
&\le \sum_{j=p}^{q} |u_j^n - v_j^n| \\
&\quad - r d_q + r d_{p-1}
\end{aligned}
$$
이다. (1)의 (ii)에 의해
$$
\begin{aligned}
-r d_q &\le r\bigl(\mathsf{g}(m_q, m_{q+1}) \\
&\qquad - \mathsf{g}(m_q, M_{q+1})\bigr) \\
&\le M_{q+1} - m_{q+1}, \\
r d_{p-1} &\le r\bigl(\mathsf{g}(M_{p-1}, M_p) \\
&\qquad - \mathsf{g}(m_{p-1}, M_p)\bigr) \\
&\le M_{p-1} - m_{p-1}
\end{aligned}
$$
이다. 첫째 줄에서는 $\mathsf{g}(M_q, M_{q+1}) \ge \mathsf{g}(m_q, M_{q+1})$을, 셋째 줄에서는 $\mathsf{g}(m_{p-1}, m_p) \ge \mathsf{g}(m_{p-1}, M_p)$를 썼다. 오른쪽의 두 수는 $|u_{q+1}^n - v_{q+1}^n|$과 $|u_{p-1}^n - v_{p-1}^n|$이므로 첫째 부등식을 얻는다. 그 오른쪽은 $\mathbb{Z}$ 위의 합 이하이고, $\mathbb{Z}$의 모든 유한 부분집합은 어떤 $p \le j \le q$의 범위에 포함되므로 둘째 부등식이 나온다.

(ii) $t_n \le t < t_{n+1}$인 $n$을 잡는다. 유한부피법과 CFL 조건의 (1)과 (2)의 (i)에 의해 왼쪽은 $h\sum_{j \in \mathbb{Z}} |u_j^n - v_j^n|$이고 처음 값은 $[m, M]$에 든다. (i)을 거듭 쓰면 이것은 $h\sum_{j \in \mathbb{Z}} |u_j^0 - v_j^0|$ 이하이고, 그 항목의 (2)의 (ii)에 의해 $\int_{\mathbb{R}} |f - g|$ 이하이다.

**(5).** $v_j^n = u_{j+1}^n$은 처음 값이 $[m, M]$에 드는 격자해이다. (4)의 (i)을 쓴다. 둘째 문장은 유한부피법과 CFL 조건의 (1)과 (2)의 (iii)에서 나온다.

**(6).** (i) 점화식에서
$$
\begin{aligned}
&|u_j^{n+1} - u_j^n| \\
&\le r\bigl|\mathsf{g}(u_j^n, u_{j+1}^n) - \mathsf{g}(u_j^n, u_j^n)\bigr| \\
&\quad + r\bigl|\mathsf{g}(u_j^n, u_j^n) - \mathsf{g}(u_{j-1}^n, u_j^n)\bigr| \\
&\le r\Lambda_2|u_{j+1}^n - u_j^n| \\
&\quad + r\Lambda_1|u_j^n - u_{j-1}^n|
\end{aligned}
$$
이다. $h$를 곱해 $j$에 대하여 더한다. $hr = \tau$이다.

(ii) $s \le t$라 하고 $t_l \le s < t_{l+1}$, $t_n \le t < t_{n+1}$이라 하자. (i)을 $l$부터 $n - 1$까지 더하고 (5)를 쓰면 왼쪽은 $(n - l)\tau(\Lambda_1 + \Lambda_2)\operatorname{TV}(f)$ 이하이다. $n\tau \le t$이고 $l\tau > s - \tau$이므로 $(n - l)\tau < t - s + \tau$이다. $s$와 $t$가 $\tau$의 정수배이면 $s = t_l$, $t = t_n$이므로 $(n - l)\tau = t - s$이다.

**(7).** (i) 왼쪽 유량 $F(a)$는 첫째 변수에 대하여 단조증가이고 둘째 변수에는 상수이다. 립시츠 상수로 $\Lambda$와 $0$을 쓸 수 있으므로 (1)의 (i)이 적용된다. 오른쪽 유량에서는 $0$과 $\Lambda$를 쓴다.

(ii) 점화식의 오른쪽을 정리하면
$$
\begin{aligned}
&\mathcal{H}(a, b, c) = (1 - 2Dr)\,b \\
&\quad + r\Bigl(Da + \tfrac{1}{2}F(a)\Bigr) \\
&\quad + r\Bigl(Dc - \tfrac{1}{2}F(c)\Bigr)
\end{aligned}
$$
이다. $2Dr \le 1$이므로 첫째 항은 $b$에 대하여 단조증가이다. $a < a'$이 $[m, M]$의 수이면 $|F(a') - F(a)| \le \Lambda(a' - a) \le 2D(a' - a)$이므로 $Da \pm \frac{1}{2}F(a)$는 모두 단조증가이다. 립시츠 상수는 $\mathsf{g}_D(a, b) = \bigl(\frac{1}{2}F(a) + Da\bigr) + \bigl(\frac{1}{2}F(b) - Db\bigr)$에서 읽는다. 랙스–프리드릭스 유량은 $2D = \frac{1}{r}$인 경우이다.
:::

## 예시와 반례

:::example[초록불: 두 퍼짐 계수의 비교]
교통 흐름의 $F(s) = s(1 - s)$는 $[0, 1]$에서 단조가 아니므로 상류 유량을 쓸 수 없습니다. $F'(s) = 1 - 2s$이므로 $\Lambda = 1$입니다. $j \le -1$이면 $u_j^0 = 1$, $j \ge 0$이면 $u_j^0 = 0$이라 합시다. 멈춰 있던 차들 앞의 신호가 초록불로 바뀐 것입니다.

$D = \frac{1}{2}$, $r = \frac{1}{2}$이면 $\Lambda \le 2D \le \frac{1}{r}$이므로 단조입니다. 두 걸음 뒤 $j = -2, -1, 0, 1$의 값은
$$
\frac{57}{64},\ \frac{41}{64},\ \frac{23}{64},\ \frac{7}{64}
$$
입니다. 랙스–프리드릭스 유량으로 $r = 1$이면 한 걸음 뒤 $j = -1, 0$의 값이 모두 $\frac{1}{2}$이고, 두 걸음 뒤 $j = -2, -1, 0, 1$의 값은 $\frac{5}{8}, \frac{5}{8}, \frac{3}{8}, \frac{3}{8}$입니다. 이웃한 두 칸이 같은 값을 갖는 계단 모양이 남습니다.

두 결과 모두 처음 값처럼 왼쪽에서 오른쪽으로 줄기만 하고, 전변동은 $1$ 그대로이며, 값은 $[0, 1]$에 듭니다.
:::

:::example[구간에서의 꼴이 말하는 것]
단조 방법의 두 격자해의 처음 값이 $j = 0$에서만 다르고 그 차가 $\varepsilon$이라 합시다. (4)의 (i)에 의해 $n$걸음 뒤의 차의 절댓값을 모두 더해도 $|\varepsilon|$ 이하입니다. 초깃값을 잘못 적은 실수는 퍼질 수는 있어도 합이 커지지는 않습니다. $[p, q]$에서의 차는 $[p - n, q + n]$에서의 처음의 차로 눌립니다. 한 걸음에 한 칸이라는 전파가 어림에도 그대로 들어 있습니다.
:::

:::counterexample[너무 큰 격자비]
$F(s) = s$에서 왼쪽 유량을 $r = 2$로 쓰면 $\mathcal{H}(a, b, c) = -b + 2a$이므로 둘째 변수에 대하여 단조증가가 아닙니다. $j \le -1$이면 $u_j^0 = 1$, $j \ge 0$이면 $u_j^0 = 0$으로 시작하면 한 걸음 뒤 $u_0^1 = 2$, 두 걸음 뒤 $u_0^2 = 0$, $u_1^2 = 4$입니다. 전변동은 $1$에서 $3$, $9$로 커집니다. (2)와 (5)가 모두 깨집니다.
:::

:::counterexample[단조가 아닌 중심 유량]
중심 유량 $\frac{1}{2}(F(a) + F(b))$는 $F(s) = s$이면 둘째 변수에 대하여 순증가입니다. (1)의 (ii)에 의해 $r$을 아무리 작게 해도 $[0, 1]$에서 단조가 되지 않습니다. 시각 간격을 줄여서 고칠 수 있는 결함과 그렇지 않은 결함이 있는 것입니다.
:::

## 확인 질문

:::check[랙스–프리드릭스 유량의 단조를 (1)의 (i)로 얻을 수 있는가? $\Lambda > 0$이라 하자.]
(7)의 (ii)가 준 상수로는 얻을 수 없습니다. $D = \frac{1}{2r}$이면 $\Lambda_1 + \Lambda_2 = \Lambda + \frac{1}{r}$이므로 $r(\Lambda_1 + \Lambda_2) = r\Lambda + 1 > 1$입니다. (i)은 충분조건일 뿐이고, 두 변수에서 $F$의 변화가 서로 지워진다는 것을 보지 못합니다. 그래서 (7)은 $\mathcal{H}$를 직접 정리했습니다.
:::

:::check[$F(s) = s^2$이고 값이 $[-1, 2]$에 드는 문제를 $\mathsf{g}_D$로 풀려고 한다. $r$을 가장 크게 잡으려면 $D$를 얼마로 하면 되는가?]
$[-1, 2]$에서 $|F'(s)| = |2s|$의 최댓값은 $4$이므로 $\Lambda = 4$입니다. $4 \le 2D \le \frac{1}{r}$이어야 하므로 $r \le \frac{1}{4}$이고, $r = \frac{1}{4}$이면 $D = 2$입니다. 이때의 유량은 랙스–프리드릭스 유량입니다.
:::
