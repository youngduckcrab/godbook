---
title: 루비–래코프 정리
title_en: The Luby–Rackoff Theorem
aliases: [루비-래코프 구성, 네 라운드 파이스텔, 의사난수 함수로 만든 의사난수 순열, Luby–Rackoff construction, four-round Feistel, pseudorandom permutations from pseudorandom functions]
kind: theorem
field: computer-science
msc: ["94A60", "68Q06"]
level: undergrad
summary: 서로 독립인 균등한 무작위 함수 네 개로 파이스텔 순열을 네 라운드 만들면, 양쪽으로 묻는 어떤 공격자도 질문이 반쪽 단어의 수의 제곱근보다 훨씬 적은 동안에는 균등한 무작위 순열과 거의 구별하지 못한다는 것을 증명한다. 라운드 함수를 의사난수 함수로 바꾸면 의사난수 순열이 된다.
requires: [feistel-permutation, pseudorandom-permutation, pseudorandom-function, transcript-probability-bound, computational-indistinguishability, adversary-with-queries, boolean-circuit, independent-random-variables, properties-of-probability, finite-product-of-reals, order-properties-of-reals]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "12.3절과 12.4절, p. 77–83, Theorem 52, Lemma 53–56"
    checked: original
    note: "출처는 무작위로 답하는 가상의 응답자를 사이에 두고 두 번 견주며, 되풀이해 묻지 않는 공격자만 증명하고 나머지는 말로 처리한다. 이 항목은 대화 기록의 확률의 비를 균등한 무작위 순열과 바로 견주고 되풀이하는 질문도 다룬다. 출처의 Theorem 52 는 의사난수 함수로 만든 순열에 양쪽으로 묻는 경우까지 말한다. 이 항목의 (2)는 앞쪽으로만 묻는 경우이다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "#PRPfromPRF 와 그 증명, lec_05_prf-from-prg.md:195–224"
    checked: original
    note: "세 라운드로 앞쪽으로만 묻는 공격자를 다루고, 무작위 함수와 견준다. 라운드 함수를 무작위 함수로 바꾼 뒤 가운데 값들이 겹칠 확률이 작다는 것을 보인다. 이 항목은 네 라운드를 다루고 무작위 순열과 바로 견준다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$r$라운드 파이스텔 순열 $\Psi(f_1, \dots, f_r)$는 [[feistel-permutation|파이스텔 순열]]의 것이고, $[\varphi]$, $[\varphi^{\pm}]$, 균등한 무작위 순열과 의사난수 순열은 [[pseudorandom-permutation|의사난수 순열]], 균등한 무작위 함수와 의사난수 함수는 [[pseudorandom-function|의사난수 함수]], $\approx_{s,q,\varepsilon}$은 [[computational-indistinguishability|계산으로 구별되지 않음]]의 것이다. $n, k \ge 1$과 $q, r, s \ge 0$은 정수, $\varepsilon \ge 0$은 실수이고
$$
\beta_q = q(q - 1)\Bigl(\frac{1}{2^n} + \frac{1}{2^{2n+1}}\Bigr)
$$
로 둔다. $\pi$는 $\{0, 1\}^{2n}$의 균등한 무작위 순열이다.

1. (무작위 함수 네 개) $\rho_1, \rho_2, \rho_3, \rho_4$가 $\{0, 1\}^n$에서 $\{0, 1\}^n$으로 가는 서로 독립인 균등한 무작위 함수이고 $\Psi = \Psi(\rho_1, \rho_2, \rho_3, \rho_4)$이면, 모든 $s$에서
   $$
   [\Psi^{\pm}] \approx_{s,q,\beta_q} [\pi^{\pm}]
   $$
   이다. 특히 $[\Psi] \approx_{s,q,\beta_q} [\pi]$이다.
2. (의사난수 함수 네 개) $F : \{0, 1\}^k \times \{0, 1\}^n \to \{0, 1\}^n$이고 $(K, x)$를 $F_K(x)$로 보내는 함수가 크기 $r$인 회로로 계산된다고 하자.
   $$
   \begin{aligned}
   T = {}&q(3r + 16n) \\
   &+ \frac{3q(q - 1)}{2}(8n + 1)
   \end{aligned}
   $$
   이고 $F$가 $(s + T, q, \varepsilon)$-의사난수 함수이면, 열쇠 $K = K_1K_2K_3K_4 \in \{0, 1\}^{4k}$에 대하여
   $$
   E_K = \Psi(F_{K_1}, F_{K_2}, F_{K_3}, F_{K_4})
   $$
   로 정한 $E$는 $(s, q, 4\varepsilon + \beta_q)$-의사난수 순열이다.
:::

:::english
The $r$-round Feistel permutation $\Psi(f_1, \dots, f_r)$, the responders $[\varphi]$ and $[\varphi^{\pm}]$, uniformly random permutations and functions, pseudorandom permutations and functions, and $\approx_{s,q,\varepsilon}$ are as in the corresponding entries. Here $n, k \ge 1$ and $q, r, s \ge 0$ are integers, $\varepsilon \ge 0$ is real, and
$$
\beta_q = q(q - 1)\Bigl(\frac{1}{2^n} + \frac{1}{2^{2n+1}}\Bigr).
$$
Let $\pi$ be a uniformly random permutation of $\{0, 1\}^{2n}$.

1. (Four random functions) If $\rho_1, \rho_2, \rho_3, \rho_4$ are mutually independent uniformly random functions from $\{0, 1\}^n$ to $\{0, 1\}^n$ and $\Psi = \Psi(\rho_1, \rho_2, \rho_3, \rho_4)$, then for all $s$
   $$
   [\Psi^{\pm}] \approx_{s,q,\beta_q} [\pi^{\pm}].
   $$
   In particular $[\Psi] \approx_{s,q,\beta_q} [\pi]$.
2. (Four pseudorandom functions) Let $F : \{0, 1\}^k \times \{0, 1\}^n \to \{0, 1\}^n$, and suppose the function sending $(K, x)$ to $F_K(x)$ is computed by a circuit of size $r$. If
   $$
   \begin{aligned}
   T = {}&q(3r + 16n) \\
   &+ \frac{3q(q - 1)}{2}(8n + 1)
   \end{aligned}
   $$
   and $F$ is an $(s + T, q, \varepsilon)$-pseudorandom function, then $E$, defined for keys $K = K_1K_2K_3K_4 \in \{0, 1\}^{4k}$ by
   $$
   E_K = \Psi(F_{K_1}, F_{K_2}, F_{K_3}, F_{K_4}),
   $$
   is an $(s, q, 4\varepsilon + \beta_q)$-pseudorandom permutation.
:::

## 직관

[[feistel-permutation|파이스텔 순열]]을 세 라운드까지 하면 흔적이 남았습니다. 네 라운드이면 왜 괜찮을까요? 네 라운드를 겉과 속으로 나누어 봅시다. 첫 라운드와 마지막 라운드는 손님을 흩어 놓는 문지기입니다. 가운데 두 라운드가 실제로 답을 정하는 일꾼입니다. 일꾼은 전에 본 적 없는 번호를 받을 때마다 새로 균등한 단어를 뽑아 씁니다. 그러니 문지기가 같은 번호를 두 번 들여보내지만 않으면, 일꾼들이 내놓는 답은 모두 새것이고 균등한 답과 다를 바 없습니다.

문지기가 실수할 확률은 얼마일까요? 질문 두 개를 들여보낼 때 첫 라운드의 결과가 우연히 겹칠 확률은 많아야 $2^{-n}$입니다. 되돌리는 질문을 위해 반대쪽 문에도 문지기가 필요하고, 마지막 라운드가 그 일을 합니다. 질문의 쌍이 $q(q-1)/2$개이고 문이 둘이므로 모두 $q(q-1)2^{-n}$입니다. $\beta_q$의 작은 항은 순열의 답이 서로 달라야 해서 생기는 차이입니다.

(1)은 공격자의 크기를 묻지 않습니다. 계산이 아니라 확률만으로 얻은 결과이기 때문입니다. 계산은 (2)에서 균등한 무작위 함수를 의사난수 함수로 바꿀 때 처음 들어옵니다. 라운드가 넷이라 네 번 바꾸고, 그래서 $4\varepsilon$입니다.

어림이 쓸모 있으려면 $q$가 $2^{n/2}$보다 훨씬 작아야 합니다. 단어 전체의 길이가 $2n$이므로 이것은 [[pseudorandom-permutation|순열과 함수를 구별하는]] 데 필요한 $2^n$번보다 적은 수입니다.

## 증명

:::idea
입력과 출력의 쌍 $d$개를 정해 놓고 네 라운드가 그 쌍들을 모두 지날 확률을 아래에서 어림한다. 첫째와 넷째 라운드 함수를 먼저 정해, 가운데 두 라운드에 들어가는 단어들이 서로 다르면 확률이 정확히 $4^{-nd}$이다.
:::

:::hint
입력 $(L, R)$와 출력 $(S, T)$가 정해지면 $X = L \oplus f_1(R)$과 $Y = T \oplus f_4(S)$도 정해진다. $f_2$와 $f_3$이 $X$와 $Y$에서 가져야 하는 값을 구해 본다.
:::

:::hint
$X$ 둘이 겹칠 확률을 $R$가 같은 경우와 다른 경우로 나누어 구한다. 그다음 [[transcript-probability-bound|대화 기록의 확률로 하는 어림]]을 $B = \emptyset$으로 쓴다.
:::

:::proof
[[adversary-with-queries|공격자와 응답자]]의 번호를 "AQ", [[computational-indistinguishability|계산으로 구별되지 않음]]의 번호를 "CI", [[pseudorandom-function|의사난수 함수]]의 번호를 "RF"를 붙여 인용한다. $M = 4^n$이다.

**(1)** [[transcript-probability-bound|대화 기록의 확률로 하는 어림]]의 (2)를 $\mathcal{R} = [\Psi^{\pm}]$, $\mathcal{R}' = [\pi^{\pm}]$, $B = \emptyset$, $\delta = 0$, $\eta = \beta_q$로 쓴다. $p_{\mathcal{R}'}(\tau) > 0$인 $\tau$를 잡고 $p_{\mathcal{R}}(\tau) \ge (1 - \beta_q)p_{\mathcal{R}'}(\tau)$를 보이면 된다.

*쌍으로 바꾸기.* $\tau$의 질문 $0u$와 답 $v$, 질문 $1v$와 답 $u$를 모두 쌍 $(u, v)$로 적고, 서로 다른 쌍을 $(u_1, v_1), \dots, (u_d, v_d)$라 하자. $d \le q$이다. 순열 $\varphi$로 답하는 응답자가 $\tau$대로 답하는 것은 정확히 모든 $j$에서 $\varphi(u_j) = v_j$일 때이다. $p_{\mathcal{R}'}(\tau) > 0$이므로 그런 순열이 있고, 따라서 $u_1, \dots, u_d$는 서로 다르고 $v_1, \dots, v_d$도 서로 다르다. [[pseudorandom-permutation|의사난수 순열]]의 (1)에 의해 $p_{\mathcal{R}'}(\tau) = 1/(M)_d$이다. $q = 0$이면 $d = 0$이고 양쪽이 $1$이므로 $d \ge 1$이라 하자.

*가운데 두 라운드.* $u_j = (L_j, R_j)$, $v_j = (S_j, T_j)$로 쓰고
$$
\begin{aligned}
X_j &= L_j \oplus \rho_1(R_j), \\
Y_j &= T_j \oplus \rho_4(S_j)
\end{aligned}
$$
로 둔다. $u_j$에서 시작한 계산은 첫 라운드 뒤에 $(R_j, X_j)$, 둘째 라운드 뒤에 $(X_j, R_j \oplus \rho_2(X_j))$이다. 둘째 성분을 $Z$라 하면 셋째 라운드 뒤는 $(Z, X_j \oplus \rho_3(Z))$이고, 넷째 라운드 뒤는
$$
\begin{aligned}
\bigl(&X_j \oplus \rho_3(Z), \\
&Z \oplus \rho_4(X_j \oplus \rho_3(Z))\bigr)
\end{aligned}
$$
이다. 이것이 $(S_j, T_j)$인 것은 정확히 $X_j \oplus \rho_3(Z) = S_j$이고 $Z = T_j \oplus \rho_4(S_j) = Y_j$일 때이다. 곧 $\Psi(u_j) = v_j$인 것은 정확히
$$
\begin{aligned}
\rho_2(X_j) &= R_j \oplus Y_j, \\
\rho_3(Y_j) &= X_j \oplus S_j
\end{aligned}
$$
일 때이다.

*겹치지 않을 확률.* $i < j$라 하자. $R_i = R_j$이면 $u_i \ne u_j$이므로 $L_i \ne L_j$이고 $X_i \ne X_j$이다. $R_i \ne R_j$이면 $X_i = X_j$인 것은 정확히 $\rho_1(R_i) \oplus \rho_1(R_j) = L_i \oplus L_j$일 때이고, RF (1)에 의해 확률이 $2^{-n}$이다. 같은 방법으로, $S_i = S_j$이면 $v_i \ne v_j$이므로 $T_i \ne T_j$이고 $Y_i \ne Y_j$이며, $S_i \ne S_j$이면 $Y_i = Y_j$일 확률이 $2^{-n}$이다. 쌍이 $d(d - 1)/2$개이므로 [[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)에 의해, $X_1, \dots, X_d$가 서로 다르고 $Y_1, \dots, Y_d$도 서로 다를 확률은 $1 - d(d-1)2^{-n}$ 이상이다.

*모으기.* 이 사건은 $\rho_1$과 $\rho_4$로만 정해진다. $\rho_1$, $\rho_4$를 이 사건이 일어나게 고정하면, 위의 조건은 서로 다른 점 $d$개에서 $\rho_2$의 값을, 서로 다른 점 $d$개에서 $\rho_3$의 값을 정한다. $\rho_2$, $\rho_3$은 $\rho_1$, $\rho_4$와 독립이고 서로도 독립이므로 RF (1)에 의해 그 확률은 $2^{-nd} \cdot 2^{-nd} = M^{-d}$이다. 따라서
$$
p_{\mathcal{R}}(\tau) \ge \Bigl(1 - \frac{d(d - 1)}{2^n}\Bigr)M^{-d}
$$
이다.

*순열과 견주기.* $0 \le c_i \le 1$이면 $\prod_i (1 - c_i) \ge 1 - \sum_i c_i$이다. 인수가 하나 늘 때 $(1 - c)(1 - e) \ge 1 - c - e$이기 때문이다($c$는 앞의 합이고, $1 - c < 0$인 경우에는 왼쪽의 곱이 $0$ 이상이고 오른쪽이 음수이다). 그러므로
$$
\begin{aligned}
\frac{(M)_d}{M^d} &= \prod_{i=0}^{d-1}\Bigl(1 - \frac{i}{M}\Bigr) \\
&\ge 1 - \frac{d(d - 1)}{2M}
\end{aligned}
$$
이다. $\alpha = d(d-1)2^{-n}$, $\gamma = d(d-1)/(2M) = d(d-1)2^{-2n-1}$이라 하자. $\alpha \le 1$이면
$$
\begin{aligned}
\frac{p_{\mathcal{R}}(\tau)}{p_{\mathcal{R}'}(\tau)} &\ge (1 - \alpha)\frac{(M)_d}{M^d} \\
&\ge (1 - \alpha)(1 - \gamma) \\
&\ge 1 - \alpha - \gamma
\end{aligned}
$$
이다. $\alpha > 1$이면 마지막 수가 음수이므로 부등식은 저절로 성립한다. $d \le q$이므로 $\alpha + \gamma \le \beta_q$이고, 보일 것이 나왔다. 앞쪽으로만 묻는 경우는 질문 $x$를 $0x$로 바꾸어 전하는 크기 $0$인 중계자와 CI (2)의 (ii)에서 나온다.

**(2)** 모든 $E_K$는 [[feistel-permutation|파이스텔 순열]]의 (1)에 의해 순열이다. $K_1, \dots, K_4$와 $\rho_1, \dots, \rho_4$를 서로 독립으로 뽑고, $0 \le i \le 4$에 대하여 처음 $i$개의 라운드 함수는 $\rho_1, \dots, \rho_i$, 나머지는 $F_{K_{i+1}}, \dots, F_{K_4}$인 네 라운드 파이스텔 순열로 답하는 응답자를 $\mathcal{H}_i$라 하자. $\mathcal{H}_0 = [E_K]$이고 $\mathcal{H}_4 = [\Psi]$이다.

$1 \le i \le 4$라 하자. $[F_K]$나 $[\rho]$에게 묻는 중계자 $\mathcal{S}$는 $l > i$인 $K_l$을, 그리고 $l < i$마다 $\{0, 1\}^n$의 균등한 단어 $q$개를 미리 서로 독립으로 뽑아 상태에 적어 둔다. 질문 $(x, y)$를 받으면 네 라운드를 차례로 계산한다. $l$번째 라운드의 함숫값은 $l < i$이면 RF (2)의 (ii)의 방법으로 미루어 정하고, $l = i$이면 물어서 얻고, $l > i$이면 $F_{K_l}$을 크기 $r$인 회로로 계산한다. 라운드마다 $\oplus$에 $4n$개 이하의 게이트가 든다. 미루어 정하는 함수는 셋 이하이고 하나에 $\frac{1}{2}q(q - 1)(5n + 3n + 1)$개 이하, $F$의 계산은 질문마다 세 번 이하이므로 크기는 $T$ 이하이다. 질문마다 꼭 한 번 묻는다.

$\mathcal{S}^{[F_K]}$의 $p$는 $\mathcal{H}_{i-1}$의 것과, $\mathcal{S}^{[\rho]}$의 $p$는 $\mathcal{H}_i$의 것과 같다. 이것을 보이려고 $\mathcal{S}$에게 하는 질문 $q$개를 정하자. $l$번째 라운드 함수에 들어가는 단어 $q$개는 이 질문들과 앞 라운드 함수들의 값으로 정해진다. 앞 라운드 함수들의 값이 정해졌을 때, $l$번째 라운드 함수의 값의 열은 미루어 정하든 균등한 무작위 함수를 쓰든 RF (2)의 (i)에 의해 분포가 같다. 라운드마다 뽑은 것들이 서로 독립이므로 $l = 1, \dots, 4$의 차례로 이것을 쓰면 네 함수의 값의 열 전체의 분포가 같고, 답은 그 값들로 정해진다.

CI (2)의 (iii)과 (3)의 (iii)에 의해 $\mathcal{H}_{i-1} \approx_{s,q,\varepsilon} \mathcal{H}_i$이고, CI (1)로 이으면 $[E_K] \approx_{s,q,4\varepsilon} [\Psi]$이다. (1)과 다시 이으면 $[E_K] \approx_{s,q,4\varepsilon + \beta_q} [\pi]$이다.
:::

## 예시와 반례

:::example[블록의 길이가 128일 때]
$n = 64$이고 $q = 2^{20}$이라 합시다. $\beta_q < 2^{40}(2^{-64} + 2^{-129}) < 2^{-23}$입니다. 균등한 무작위 함수 네 개를 쓴 네 라운드 파이스텔 순열과 길이 $128$인 단어의 균등한 무작위 순열은, 백만 번쯤 양쪽으로 물어도 이점이 $2^{-23}$보다 작습니다. $q = 2^{32}$이면 $\beta_q$가 $1$ 가까이 되어 정리가 거의 아무 말도 하지 않습니다.
:::

:::example[가장 작은 경우]
$n = 1$, $q = 2$이면 $\beta_2 = 2\bigl(\frac{1}{2} + \frac{1}{8}\bigr) = \frac{5}{4}$로 $1$보다 커서 쓸모가 없습니다. 한 글자의 함수는 $4$개이므로 $4^4 = 256$가지의 $(\rho_1, \dots, \rho_4)$를 모두 셀 수 있고, 세어 보면 입력과 출력의 쌍 두 개를 어떻게 정해도 $\Psi$의 확률이 $\pi$의 확률의 $\frac{3}{4}$배 이상입니다. 진짜 차이는 (1)의 어림보다 훨씬 작습니다. 이때 쓸 수 있는 $\eta$는 $\frac{1}{4}$입니다.
:::

:::counterexample[같은 라운드 함수를 네 번 쓰면]
$\rho_1 = \rho_2 = \rho_3 = \rho_4 = f$로 두면 양쪽으로 묻는 공격자가 바로 알아챕니다. [[feistel-permutation|파이스텔 순열]]의 (1)에서 라운드 함수의 순서를 뒤집어도 같으므로 $\Psi^{-1} = \sigma \circ \Psi \circ \sigma$입니다. $0^{2n}$을 앞쪽으로도 거꾸로도 물으면, 한 답의 두 반을 맞바꾼 것이 다른 답입니다. $f$가 무엇이든 그렇습니다. $\pi$에서는 드문 일입니다. $\pi(0^{2n}) = v$일 때 $v \ne 0^{2n}$이면 $\pi^{-1}(0^{2n})$은 $0^{2n}$이 아닌 $4^n - 1$개의 단어에서 균등하므로 그것이 $\sigma(v)$일 확률은 $1/(4^n - 1)$이고, $v = 0^{2n}$일 확률은 $4^{-n}$입니다. (1)은 네 함수가 서로 독립이라고 가정합니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $\rho_1$과 $\rho_4$가 균등한 무작위 함수라는 것을 어디에 썼는가?]
$X_i = X_j$이거나 $Y_i = Y_j$일 확률이 $2^{-n}$ 이하라는 데에만 썼습니다. 서로 다른 두 점에서의 값의 $\oplus$가 정해진 단어일 확률이 작은 함수족이면 무엇이든 그 자리에 쓸 수 있습니다. 가운데의 $\rho_2$, $\rho_3$은 서로 다른 점 $q$개에서의 값이 모두 독립이고 균등해야 합니다.
:::

:::check[(2)의 증명은 양쪽으로 묻는 공격자에게도 그대로 통하는가?]
크기의 계산을 다시 해야 합니다. 되돌리는 질문에서는 라운드 함수를 $4, 3, 2, 1$의 순서로 쓰므로, 중계자는 질문의 방향에 따라 물을 때의 앞뒤에서 하는 계산이 달라집니다. 이 진술의 $T$는 앞쪽으로만 묻는 경우의 수입니다.
:::
