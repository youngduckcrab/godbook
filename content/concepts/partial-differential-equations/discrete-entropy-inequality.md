---
title: 이산 엔트로피 부등식
title_en: The Discrete Entropy Inequality
aliases: [수치 엔트로피 유량, 이산 엔트로피 조건, cell entropy inequality, discrete entropy inequality, numerical entropy flux]
kind: theorem
field: partial-differential-equations
msc: ["65M08", "65M12", "35L65"]
level: grad
summary: 단조 방법의 수치해는 상수와의 차의 절댓값에 대하여 칸마다 엔트로피 부등식을 만족한다. 그 부등식에 쓰는 수치 엔트로피 유량을 정하고, 크루시코프 유량과의 차이를 이웃한 두 값의 차로 누르며, 시험함수를 곱해 더한 꼴을 얻는다. 단조가 아닌 방법이 잘못된 충격파를 붙들고 있는 예도 계산한다.
requires: [finite-volume-method, monotone-schemes, entropy-solution, entropy-condition-for-shocks, telescoping-sum]
proof: full
sources:
  - ref: eymard-gallouet-herbin-finite-volume-methods
    loc: "Lemma 21.2 (인쇄 p.138–139), Theorem 21.1 의 증명의 Step 2 (p.142)"
    checked: original
    note: "(2)와 그 증명은 출처의 것이다. 출처는 수치 유량의 단조와 CFL 조건 (21.9)를 가정하고 모든 실수 κ 에서 적으며, 이 항목은 k 가 값의 범위 밖에 있을 때를 따로 계산해 등식으로 적었다. 출처의 p.142 는 유량함수가 단조증가이고 왼쪽 유량을 쓸 때 수치 엔트로피 유량이 왼쪽 값의 크루시코프 유량이 된다는 것을 쓰며, 첫째 확인 질문의 계산과 같다."
  - ref: fjordholm-lye-monotone-schemes
    loc: "Lemma 2 의 증명, 수치 엔트로피 유량과 식 (6) (p.4)"
    checked: original
    note: "출처의 (6)은 (3)의 (i)과 같은 어림을 상수 2C_F 로 적고 증명을 생략한다. 이 항목은 두 변수의 상수를 나누어 2 가 없는 꼴로 증명했다. 부등식에 시험함수를 곱해 부분합으로 바꾸는 (4)는 출처의 계산을 시험함수가 격자에서만 정해진 꼴로 적은 것이다."
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Burgers_approximate 노트북, Examples 절의 칸 12, Transonic rarefactions 절의 칸 15"
    checked: original
    note: "음수에서 양수로 올라가는 자료에서 빠르기 (a + b)/2 의 충격파 하나로 유량을 정하면 엔트로피 조건을 어기는 충격파가 남는다는 것을 수치로 보인다. 반례 '제자리에 멈춘 팽창 충격파'와 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$F$, $h$, $\tau$, $r$, 수치 유량 $\mathsf{g}$, 격자해, $\mathbb{Z}$ 위의 합은 [[finite-volume-method|유한부피법과 CFL 조건]]의 것이다. $m \le M$은 실수이고 $\Lambda_1$, $\Lambda_2$는 $[m, M]$에서의 $\mathsf{g}$의 첫째, 둘째 립시츠 상수이다. $q_F(a, k) = F(\max(a, k)) - F(\min(a, k))$는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 크루시코프 유량이다.

**수치 엔트로피 유량.** 실수 $k$, $a$, $b$에 대하여
$$
\begin{aligned}
&Q_k(a, b) \\
&\quad = \mathsf{g}\bigl(\max(a, k), \max(b, k)\bigr) \\
&\qquad - \mathsf{g}\bigl(\min(a, k), \min(b, k)\bigr)
\end{aligned}
$$
로 두고 $\mathsf{g}$의 **수치 엔트로피 유량**(numerical entropy flux)이라 한다.

다음이 성립한다. $j$는 정수, $n$은 $0$ 이상인 정수이다.

1. (적합) 모든 실수 $k$, $a$에서 $Q_k(a, a) = q_F(a, k)$이다.
2. (**이산 엔트로피 부등식**) 방법이 [[monotone-schemes|단조 방법의 안정성]]의 뜻으로 $[m, M]$에서 단조이고, $(u_j^n)$이 모든 $j$에서 $u_j^0 \in [m, M]$인 격자해라 하자. 모든 실수 $k$와 모든 $j$, $n$에서
   $$
   \begin{aligned}
   &|u_j^{n+1} - k| \\
   &\ \le |u_j^n - k| \\
   &\quad - r\bigl(Q_k(u_j^n, u_{j+1}^n) \\
   &\qquad\quad - Q_k(u_{j-1}^n, u_j^n)\bigr)
   \end{aligned}
   $$
   이다. $k \le m$이거나 $k \ge M$이면 등호가 성립한다.
3. (크루시코프 유량과의 차이) $a, b \in [m, M]$이라 하자. 여기서는 방법이 단조가 아니어도 된다.
   - (i) 모든 실수 $k$에서 $|Q_k(a, b) - q_F(a, k)| \le \Lambda_2|b - a|$이다.
   - (ii) 모든 실수 $k$에서 $|Q_k(a, b) - q_F(b, k)| \le \Lambda_1|b - a|$이다.
   - (iii) $k \in [m, M]$이면 $|Q_k(a, b)| \le \Lambda_1|a - k| + \Lambda_2|b - k|$이다.
4. (**시험함수를 곱한 꼴**) (2)의 가정 아래 $k$가 실수이고 $0 \le n_0 < n_1$이 정수라 하자. $n_0 \le n \le n_1$인 정수 $n$과 정수 $j$마다 $0$ 이상인 실수 $\varphi_j^n$이 정해져 있고, $n$마다 유한 개의 $j$를 뺀 모든 $j$에서 $\varphi_j^n = 0$이면
   $$
   \begin{aligned}
   &h\sum_{j \in \mathbb{Z}} |u_j^{n_1} - k|\,\varphi_j^{n_1} \\
   &\le h\sum_{j \in \mathbb{Z}} |u_j^{n_0} - k|\,\varphi_j^{n_0} \\
   &\ + \sum_{n=n_0}^{n_1-1}\sum_{j \in \mathbb{Z}} \Bigl( h\,|u_j^n - k| \\
   &\qquad\quad \times \bigl(\varphi_j^{n+1} - \varphi_j^n\bigr) \\
   &\qquad + \tau\,Q_k(u_j^n, u_{j+1}^n) \\
   &\qquad\quad \times \bigl(\varphi_{j+1}^{n+1} - \varphi_j^{n+1}\bigr) \Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
$F$, $h$, $\tau$, $r$, a numerical flux $\mathsf{g}$, grid solutions and sums over $\mathbb{Z}$ are those of the item on the finite volume method. $m \le M$ are real numbers and $\Lambda_1$, $\Lambda_2$ are a first and a second Lipschitz constant of $\mathsf{g}$ on $[m, M]$. $q_F(a, k) = F(\max(a, k)) - F(\min(a, k))$ is the Kruzkov flux of the item on entropy solutions.

**Numerical entropy flux.** For real $k$, $a$, $b$ put
$$
\begin{aligned}
&Q_k(a, b) \\
&\quad = \mathsf{g}\bigl(\max(a, k), \max(b, k)\bigr) \\
&\qquad - \mathsf{g}\bigl(\min(a, k), \min(b, k)\bigr)
\end{aligned}
$$
and call it the **numerical entropy flux** of $\mathsf{g}$.

The following hold. Here $j$ is an integer and $n$ is an integer $\ge 0$.

1. (Consistency) $Q_k(a, a) = q_F(a, k)$ for all real $k$, $a$.
2. (**Discrete entropy inequality**) Let the scheme be monotone on $[m, M]$ in the sense of the item on monotone schemes, and let $(u_j^n)$ be a grid solution with $u_j^0 \in [m, M]$ for every $j$. For every real $k$ and all $j$, $n$,
   $$
   \begin{aligned}
   &|u_j^{n+1} - k| \\
   &\ \le |u_j^n - k| \\
   &\quad - r\bigl(Q_k(u_j^n, u_{j+1}^n) \\
   &\qquad\quad - Q_k(u_{j-1}^n, u_j^n)\bigr).
   \end{aligned}
   $$
   If $k \le m$ or $k \ge M$, equality holds.
3. (Difference from the Kruzkov flux) Let $a, b \in [m, M]$. Here the scheme need not be monotone.
   - (i) $|Q_k(a, b) - q_F(a, k)| \le \Lambda_2|b - a|$ for every real $k$.
   - (ii) $|Q_k(a, b) - q_F(b, k)| \le \Lambda_1|b - a|$ for every real $k$.
   - (iii) If $k \in [m, M]$, then $|Q_k(a, b)| \le \Lambda_1|a - k| + \Lambda_2|b - k|$.
4. (**Tested form**) Under the assumptions of (2), let $k$ be real and let $0 \le n_0 < n_1$ be integers. If for every integer $n$ with $n_0 \le n \le n_1$ and every integer $j$ a real number $\varphi_j^n \ge 0$ is given, and for each $n$ we have $\varphi_j^n = 0$ for all but finitely many $j$, then
   $$
   \begin{aligned}
   &h\sum_{j \in \mathbb{Z}} |u_j^{n_1} - k|\,\varphi_j^{n_1} \\
   &\le h\sum_{j \in \mathbb{Z}} |u_j^{n_0} - k|\,\varphi_j^{n_0} \\
   &\ + \sum_{n=n_0}^{n_1-1}\sum_{j \in \mathbb{Z}} \Bigl( h\,|u_j^n - k| \\
   &\qquad\quad \times \bigl(\varphi_j^{n+1} - \varphi_j^n\bigr) \\
   &\qquad + \tau\,Q_k(u_j^n, u_{j+1}^n) \\
   &\qquad\quad \times \bigl(\varphi_{j+1}^{n+1} - \varphi_j^{n+1}\bigr) \Bigr).
   \end{aligned}
   $$
:::

## 직관

엔트로피 해는 $|u - k|$의 양이 저절로 늘지 않는 해입니다. 이 항목은 같은 말을 칸마다 적습니다. 칸에 든 $|u - k|$의 양은 두 경계로 드나든 만큼 바뀌고, 그보다 더 줄 수는 있어도 늘지는 않습니다. 장부에 빗대면 $u$의 장부는 늘 맞고, $|u - k|$의 장부에는 새어 나간 양만 있고 저절로 생긴 양은 없습니다.

경계를 지나는 $|u - k|$의 양이 $Q_k$입니다. $|u - k| = \max(u, k) - \min(u, k)$이므로, $\max(u, k)$의 유량에서 $\min(u, k)$의 유량을 빼면 됩니다. 단조라는 조건은 여기서 쓰입니다. 칸마다 $k$와 견주어 큰 쪽을 고른 값들로 한 걸음을 가면, 먼저 한 걸음을 간 뒤에 큰 쪽을 고른 것 이상입니다.

(3)은 이웃한 두 값이 가까우면 $Q_k$가 참된 유량 $q_F$에 가깝다고 말합니다. 전변동이 유한하면 이웃한 값의 차를 모두 더한 것이 눌리므로, $Q_k$를 $q_F$로 바꾸면서 생기는 오차도 눌립니다. (4)는 그 바꿔치기를 할 수 있게 (2)를 시험함수와 짝지은 것입니다.

## 증명

:::idea
단조인 $\mathcal{H}$에 $\max(u, k)$들과 $\min(u, k)$들을 넣어 빼면 (2)가 나온다. (3)은 $\max$와 $\min$이 두 수의 차를 나누어 갖는다는 등식에서 나온다.
:::

:::hint
$\mathcal{H}(k, k, k) = k$이므로 $\mathcal{H}$에 $\max(u, k)$들을 넣은 값은 $u_j^{n+1}$ 이상이면서 $k$ 이상이다.
:::

:::hint
모든 실수 $a$, $b$, $k$에서 $|\max(b, k) - \max(a, k)| + |\min(b, k) - \min(a, k)| = |b - a|$이다.
:::

:::proof
**(1).** 수치 유량의 조건 $\mathsf{g}(s, s) = F(s)$를 $s = \max(a, k)$와 $s = \min(a, k)$에 쓴다.

**(2).** [[monotone-schemes|단조 방법의 안정성]]의 (2)에 의해 모든 $u_j^n$이 $[m, M]$에 든다. $n$을 정하고 $u_j = u_j^n$으로 줄여 쓴다.

먼저 $m \le k \le M$이라 하자. $\overline{u}_j = \max(u_j, k)$, $\underline{u}_j = \min(u_j, k)$도 $[m, M]$의 수이다. $\mathcal{H}$는 그 항목의 함수이고 $\mathcal{H}(k, k, k) = k$이다. 단조에 의해 $\mathcal{H}(\overline{u}_{j-1}, \overline{u}_j, \overline{u}_{j+1})$은 $u_j^{n+1}$ 이상이고 $k$ 이상이므로 $\max(u_j^{n+1}, k)$ 이상이다. 같은 까닭으로 $\mathcal{H}(\underline{u}_{j-1}, \underline{u}_j, \underline{u}_{j+1})$은 $\min(u_j^{n+1}, k)$ 이하이다. 두 식을 빼면
$$
\begin{aligned}
&|u_j^{n+1} - k| \\
&\le \mathcal{H}(\overline{u}_{j-1}, \overline{u}_j, \overline{u}_{j+1}) \\
&\quad - \mathcal{H}(\underline{u}_{j-1}, \underline{u}_j, \underline{u}_{j+1}) \\
&= \overline{u}_j - \underline{u}_j \\
&\quad - r\bigl(Q_k(u_j, u_{j+1}) \\
&\qquad\quad - Q_k(u_{j-1}, u_j)\bigr)
\end{aligned}
$$
이고 $\overline{u}_j - \underline{u}_j = |u_j - k|$이다.

$k \ge M$이면 모든 값이 $k$ 이하이므로 $Q_k(u_j, u_{j+1}) = F(k) - \mathsf{g}(u_j, u_{j+1})$이다. 점화식에서
$$
\begin{aligned}
&k - u_j^{n+1} \\
&= (k - u_j) \\
&\quad + r\bigl(\mathsf{g}(u_j, u_{j+1}) \\
&\qquad\quad - \mathsf{g}(u_{j-1}, u_j)\bigr) \\
&= |u_j - k| \\
&\quad - r\bigl(Q_k(u_j, u_{j+1}) \\
&\qquad\quad - Q_k(u_{j-1}, u_j)\bigr)
\end{aligned}
$$
이므로 등호가 성립한다. $k \le m$이면 $Q_k(u_j, u_{j+1}) = \mathsf{g}(u_j, u_{j+1}) - F(k)$이고, 점화식에서 $k$를 뺀 것이 등식이다.

**(3).** (i) (1)에 의해
$$
\begin{aligned}
&Q_k(a, b) - q_F(a, k) \\
&= \mathsf{g}(\overline{a}, \overline{b}) - \mathsf{g}(\overline{a}, \overline{a}) \\
&\quad - \bigl(\mathsf{g}(\underline{a}, \underline{b}) - \mathsf{g}(\underline{a}, \underline{a})\bigr)
\end{aligned}
$$
이다. 위의 막대와 아래의 막대는 $k$와의 최댓값과 최솟값이다. $k \in [m, M]$이면 여기 나오는 수가 모두 $[m, M]$에 들므로 절댓값은 $\Lambda_2\bigl(|\overline{b} - \overline{a}| + |\underline{b} - \underline{a}|\bigr)$ 이하이다. $a \le b$이면 $\overline{b} - \overline{a}$와 $\underline{b} - \underline{a}$가 모두 $0$ 이상이고, $\overline{s} + \underline{s} = s + k$이므로 둘의 합은 $b - a$이다. $a > b$이면 자리를 바꾼다. $k > M$이면 $\overline{a} = \overline{b} = k$이므로 첫째 줄의 차는 $0$이고 둘째 괄호에서는 $\underline{a} = a$, $\underline{b} = b$이므로 절댓값이 $\Lambda_2|b - a|$ 이하이다. $k < m$이면 둘째 괄호가 $0$이고 첫째 줄에서 같은 어림을 얻는다.

(ii) $q_F(b, k) = \mathsf{g}(\overline{b}, \overline{b}) - \mathsf{g}(\underline{b}, \underline{b})$를 빼고 첫째 변수를 바꾸는 것이므로 $\Lambda_2$가 $\Lambda_1$로 바뀐다.

(iii) 첫째 변수를 $\overline{a}$에서 $\underline{a}$로, 이어서 둘째 변수를 $\overline{b}$에서 $\underline{b}$로 바꾸면 $|Q_k(a, b)| \le \Lambda_1|\overline{a} - \underline{a}| + \Lambda_2|\overline{b} - \underline{b}|$이고, 이것이 결론이다.

**(4).** $\eta_j^n = |u_j^n - k|$, $Q_j^n = Q_k(u_j^n, u_{j+1}^n)$으로 쓴다. (2)에 $h\varphi_j^{n+1} \ge 0$을 곱해 $j$에 대하여 더하고, $0$이 아닌 항이 유한 개이므로 번호를 하나 옮기면
$$
\begin{aligned}
&h\sum_{j \in \mathbb{Z}} \eta_j^{n+1}\varphi_j^{n+1} \\
&\le h\sum_{j \in \mathbb{Z}} \eta_j^n\varphi_j^{n+1} \\
&\quad - \tau\sum_{j \in \mathbb{Z}} (Q_j^n - Q_{j-1}^n)\varphi_j^{n+1} \\
&= h\sum_{j \in \mathbb{Z}} \eta_j^n\varphi_j^n \\
&\quad + h\sum_{j \in \mathbb{Z}} \eta_j^n\bigl(\varphi_j^{n+1} - \varphi_j^n\bigr) \\
&\quad + \tau\sum_{j \in \mathbb{Z}} Q_j^n\bigl(\varphi_{j+1}^{n+1} - \varphi_j^{n+1}\bigr)
\end{aligned}
$$
이다. $n_0 \le n < n_1$에서 더하면 [[telescoping-sum|망원 합]]으로 결론을 얻는다.
:::

## 예시와 반례

:::example[충격파가 있는 칸에서 줄어드는 양]
버거스 방정식을 왼쪽 유량과 $r = \frac{1}{2}$로 풉시다. $j \le -1$이면 $u_j^0 = 1$, $j \ge 0$이면 $u_j^0 = 0$이라 합니다. $[0, 1]$에서 단조인 방법입니다. 왼쪽 유량에서는 $Q_k(a, b) = q_F(a, k)$입니다. $k = \frac{1}{2}$이면 $Q_k(0, 0) = F(\tfrac{1}{2}) - F(0) = \frac{1}{8}$, $Q_k(1, 1) = Q_k(1, 0) = F(1) - F(\tfrac{1}{2}) = \frac{3}{8}$입니다.

칸 $I_0$에서 $u_0^1 = 0 + \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$이므로 (2)의 왼쪽은 $\frac{1}{4}$입니다. 오른쪽은 $\frac{1}{2} - \frac{1}{2}\bigl(\frac{1}{8} - \frac{3}{8}\bigr) = \frac{5}{8}$입니다. 이 칸에서 $\frac{3}{8}$이 사라졌습니다. 나머지 칸에서는 칸의 값과 왼쪽 이웃의 값이 같으므로 두 경계의 $Q_k$가 같고 값도 바뀌지 않아 등호가 성립합니다. 이 걸음에서 사라지는 양은 충격파가 있는 칸에서만 나옵니다.
:::

:::example[멀리서 상수인 수치해]
유한 개의 $j$를 뺀 모든 $j$에서 $u_j^0 = \kappa$라 합시다. (2)를 $k = \kappa$로 쓰고 모든 $j$에서 더합니다. 멀리서는 $Q_\kappa(\kappa, \kappa) = q_F(\kappa, \kappa) = 0$이므로 유량의 차는 더하면 모두 지워집니다. 그래서 $\sum_{j \in \mathbb{Z}} |u_j^{n+1} - \kappa| \le \sum_{j \in \mathbb{Z}} |u_j^n - \kappa|$입니다. 상수 $\kappa$도 격자해이므로 이것은 [[monotone-schemes|단조 방법의 안정성]]의 (4)의 특별한 경우이기도 합니다.
:::

:::counterexample[제자리에 멈춘 팽창 충격파]
버거스 방정식에서 두 값 사이의 충격파의 빠르기 $\frac{1}{2}(a + b)$의 부호만 보고 유량을 정해 봅시다.
$$
\mathsf{g}(a, b) = \begin{cases} \frac{1}{2}a^2 & (a + b \ge 0) \\ \frac{1}{2}b^2 & (a + b < 0) \end{cases}
$$
$a + b = 0$에서 두 식의 값이 같으므로 $\mathsf{g}$는 수치 유량의 두 조건을 만족합니다. $j \le -1$이면 $u_j^0 = -1$, $j \ge 0$이면 $u_j^0 = 1$이라 하면 모든 경계에서 유량이 $\frac{1}{2}$이므로 모든 $n$에서 $u_j^n = u_j^0$입니다. 칸을 아무리 줄여도 수치해는 $-1$에서 $1$로 올라가는 멈춘 충격파 그대로입니다. 이것은 약한 해이지만 [[entropy-condition-for-shocks|충격파의 엔트로피 조건]]의 (4)에 의해 엔트로피 해가 아닙니다.

(2)도 깨집니다. $k = 0$이고 $j = -1$이면 $Q_0(-1, 1) = \mathsf{g}(0, 1) - \mathsf{g}(-1, 0) = 0$, $Q_0(-1, -1) = \mathsf{g}(0, 0) - \mathsf{g}(-1, -1) = -\frac{1}{2}$입니다. 오른쪽은 $1 - r\bigl(0 + \frac{1}{2}\bigr) = 1 - \frac{r}{2}$인데 왼쪽은 $1$입니다. 그러므로 이 방법은 어떤 $r$에서도 $[-1, 1]$에서 단조가 아닙니다.
:::

## 확인 질문

:::check[$F$가 $[m, M]$에서 단조증가이고 왼쪽 유량을 쓸 때, (3)의 (i)의 왼쪽은 얼마인가?]
$0$입니다. $Q_k(a, b) = F(\max(a, k)) - F(\min(a, k)) = q_F(a, k)$이고 둘째 변수가 나오지 않습니다. $\Lambda_2 = 0$으로 둘 수 있다는 것과 맞습니다. 대신 (ii)의 차이는 $|q_F(a, k) - q_F(b, k)|$이고 $0$이 아닐 수 있습니다.
:::

:::check[$k \ge M$인 $k$를 (2)에 넣으면 왜 새로운 것을 알려 주지 않는가?]
이때는 모든 $j$에서 $|u_j^n - k| = k - u_j^n$이므로 (2)는 점화식의 부호를 바꾸고 상수를 더한 등식입니다. $k$가 값의 범위 안에 있어 $|u - k|$가 꺾일 때만 부등식에 내용이 생깁니다. 엔트로피 해에서 $k$를 값의 범위에서만 확인하면 되는 것과 같은 까닭입니다.
:::
