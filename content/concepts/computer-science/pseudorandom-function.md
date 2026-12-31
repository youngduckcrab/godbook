---
title: 의사난수 함수
title_en: Pseudorandom Functions
aliases: [의사 난수 함수, 유사난수 함수, 무작위 함수, 미루어 정하기, PRF, pseudorandom function, random function, lazy sampling]
kind: definition
field: computer-science
msc: ["94A60", "68Q06"]
level: undergrad
summary: 짧은 열쇠로 정해지는 함수가, 값을 물어볼 수만 있는 공격자에게 고르게 뽑은 함수처럼 보이면 의사난수 함수라 한다. 고르게 뽑은 함수의 값을 질문을 받을 때마다 하나씩 정해도 된다는 것, 의사난수 함수의 값 몇 개를 이으면 의사난수 생성기가 된다는 것, 열쇠를 여러 개 써도 이점이 열쇠의 수만큼 커질 뿐이라는 것을 증명한다.
requires: [adversary-with-queries, computational-indistinguishability, pseudorandom-generator, boolean-circuit, uniform-distribution, number-of-functions, independent-random-variables, order-properties-of-reals]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "4.1절 Pseudorandom Functions 의 Definition 17, p. 21; Lemma 53 의 증명, p. 79"
    checked: original
    note: "열쇠의 길이가 k 이고 입력과 출력의 길이가 m 인 함수로 정의한다. 이 항목은 입력과 출력의 길이를 따로 두고, 질문의 횟수를 크기와 나누어 적는다. (2)의 방식은 Lemma 53 의 증명에서 무작위 함수를 흉내 내는 데 쓰인다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "#prfdef 와 #randfuncs, lec_04_pseudorandom-functions.md:26–57"
    checked: original
    note: "값이 한 글자인 함수로, 점근적인 꼴로 정의한다. #randfuncs 는 질문을 받을 때 값을 정하는 방식을 말로 설명한다. 이 항목은 그것을 (2)의 진술로 적고 게이트의 수를 센다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
응답자와 그 여는 단어, 공격자, 중계자, $p_{\mathcal{R}}(\tau)$, $x \oplus y$는 [[adversary-with-queries|공격자와 응답자]]의 것이고, $\approx_{s,q,\varepsilon}$은 [[computational-indistinguishability|계산으로 구별되지 않음]], $U_n$은 [[pseudorandom-generator|의사난수 생성기]]의 것이다. $a, b, k \ge 1$과 $q, r, s \ge 0$은 정수, $\varepsilon \ge 0$은 실수이다.

**함수로 답하는 응답자.** 유한 확률공간 $\Omega$의 $\omega$마다 함수 $\varphi_\omega : \{0, 1\}^a \to \{0, 1\}^b$가 정해져 있다고 하자. 여는 단어가 $0$이고 질문 $x_i$에 $\varphi_\omega(x_i)$로 답하는 응답자를 **$\varphi$로 답하는 응답자**라 하고 $[\varphi]$로 쓴다. 질문은 몇 번이든 받는다.

**균등한 무작위 함수.** 공집합이 아닌 유한집합 $A$에서 $\{0, 1\}^b$로 가는 함수 전체의 집합에서 [[uniform-distribution|균등하게]] 뽑은 함수를 $A$ 위의 **균등한 무작위 함수**(uniformly random function)라 한다. $\{0, 1\}^a$ 위의 균등한 무작위 함수를 $\rho$로 쓴다.

**의사난수 함수.** 함수 $F : \{0, 1\}^k \times \{0, 1\}^a \to \{0, 1\}^b$에 대하여 $F_K(x) = F(K, x)$로 쓰고, $K$를 **열쇠**라 한다. $K$가 $\{0, 1\}^k$에서 균등할 때
$$
[F_K] \approx_{s,q,\varepsilon} [\rho]
$$
이면 $F$를 **$(s, q, \varepsilon)$-의사난수 함수**(pseudorandom function)라 한다.

다음이 성립한다.

1. (값의 분포) $\rho_A$가 유한집합 $A$ 위의 균등한 무작위 함수이고 $x_1, \dots, x_j \in A$가 서로 다르면, $\rho_A(x_1), \dots, \rho_A(x_j)$는 서로 독립이고 각각 $\{0, 1\}^b$에서 균등하다.
2. (미루어 정하기) $u_1, \dots, u_q$를 $\{0, 1\}^b$에서 균등하게 서로 독립으로 뽑자. $i$번째 질문 $x_i$에 대하여 $x_h = x_i$인 가장 작은 $h \le i$를 찾아 $u_h$로 답하는 응답자를 $\mathcal{L}$이라 하자.
   - (i) $x_1, \dots, x_q$가 $\{0, 1\}^a$의 정해진 원소이면 $\mathcal{L}$의 답의 열은 $(\rho(x_1), \dots, \rho(x_q))$와 분포가 같다. 따라서 질문을 $q$번 하는 모든 $\tau$에서 $p_{\mathcal{L}}(\tau) = p_{[\rho]}(\tau)$이고, 모든 $s$에서 $\mathcal{L} \approx_{s,q,0} [\rho]$이다.
   - (ii) $u_1, \dots, u_q$를 정하면, 앞의 질문들을 기억하고 다음 질문을 읽어 $\mathcal{L}$처럼 답하는 회로 $q$개로서 크기의 합이
     $$
     \frac{q(q - 1)}{2}(5a + 3b + 1)
     $$
     이하인 것이 있다.
3. (생성기) $F$가 $(s, j, \varepsilon)$-의사난수 함수이고 $z_1, \dots, z_j \in \{0, 1\}^a$가 서로 다른 단어이며 $jb > k$이면, $x$를 $F_x(z_1)F_x(z_2)\cdots F_x(z_j)$로 보내는 함수 $\{0, 1\}^k \to \{0, 1\}^{jb}$는 $(s, \varepsilon)$-의사난수 생성기이다.
4. (열쇠 여러 개) $t, e \ge 1$이고 $c_1, \dots, c_t \in \{0, 1\}^e$가 서로 다르다고 하자. $K_1, \dots, K_t$를 $\{0, 1\}^k$에서, $\rho_1, \dots, \rho_t$를 $\{0, 1\}^a$ 위의 균등한 무작위 함수로 서로 독립으로 뽑는다. 질문 $cx$($|c| = e$, $|x| = a$)에 $c = c_i$이면 $F_{K_i}(x)$로, 그런 $i$가 없으면 $0^b$으로 답하는 응답자를 $\mathcal{F}$라 하고, $F_{K_i}$ 대신 $\rho_i$를 쓰는 응답자를 $\mathcal{F}'$이라 하자. $(K, x)$를 $F_K(x)$로 보내는 함수가 크기 $r$인 회로로 계산되고
   $$
   \begin{aligned}
   T = {}&q(t - 1)r \\
   &+ qt(2e + 3b + 1) \\
   &+ \frac{q(q - 1)}{2} \\
   &\qquad \cdot (5e + 5a + 3b + 1)
   \end{aligned}
   $$
   이며 $F$가 $(s + T, q, \varepsilon)$-의사난수 함수이면 $\mathcal{F} \approx_{s,q,t\varepsilon} \mathcal{F}'$이다.
5. (선형인 함수) $a \ge 2$이고 모든 $K$, $x$, $x'$에서 $F_K(x \oplus x') = F_K(x) \oplus F_K(x') \oplus F_K(0^a)$이며 $s \ge 13b$, $q \ge 4$라 하자. $F$가 $(s, q, \varepsilon)$-의사난수 함수이면 $\varepsilon \ge 1 - 2^{-b}$이다.
:::

:::english
Responders and their opening words, adversaries, intermediaries, $p_{\mathcal{R}}(\tau)$ and $x \oplus y$ are as in the entry on adversaries with queries; $\approx_{s,q,\varepsilon}$ and $U_n$ are as in the corresponding entries. Here $a, b, k \ge 1$ and $q, r, s \ge 0$ are integers and $\varepsilon \ge 0$ is real.

**Responders answering with a function.** Suppose a function $\varphi_\omega : \{0, 1\}^a \to \{0, 1\}^b$ is given for each $\omega$ in a finite probability space $\Omega$. The responder whose opening word is $0$ and which answers the query $x_i$ with $\varphi_\omega(x_i)$ is called the **responder answering with $\varphi$**, written $[\varphi]$. It accepts any number of queries.

**Uniformly random functions.** A function drawn uniformly from the set of all functions from a nonempty finite set $A$ to $\{0, 1\}^b$ is called a **uniformly random function** on $A$. A uniformly random function on $\{0, 1\}^a$ is written $\rho$.

**Pseudorandom functions.** For a function $F : \{0, 1\}^k \times \{0, 1\}^a \to \{0, 1\}^b$ write $F_K(x) = F(K, x)$ and call $K$ the **key**. If, for $K$ uniform on $\{0, 1\}^k$,
$$
[F_K] \approx_{s,q,\varepsilon} [\rho],
$$
then $F$ is called an **$(s, q, \varepsilon)$-pseudorandom function**.

The following hold.

1. (Distribution of values) If $\rho_A$ is a uniformly random function on a finite set $A$ and $x_1, \dots, x_j \in A$ are distinct, then $\rho_A(x_1), \dots, \rho_A(x_j)$ are mutually independent and each is uniform on $\{0, 1\}^b$.
2. (Lazy sampling) Draw $u_1, \dots, u_q$ uniformly and independently from $\{0, 1\}^b$. Let $\mathcal{L}$ be the responder which answers the $i$th query $x_i$ with $u_h$, where $h \le i$ is the least index with $x_h = x_i$.
   - (i) For fixed elements $x_1, \dots, x_q$ of $\{0, 1\}^a$, the sequence of answers of $\mathcal{L}$ has the same distribution as $(\rho(x_1), \dots, \rho(x_q))$. Hence $p_{\mathcal{L}}(\tau) = p_{[\rho]}(\tau)$ for all $\tau$ with $q$ queries, and $\mathcal{L} \approx_{s,q,0} [\rho]$ for all $s$.
   - (ii) For fixed $u_1, \dots, u_q$ there are $q$ circuits which remember the previous queries, read the next one, and answer as $\mathcal{L}$ does, with total size at most
     $$
     \frac{q(q - 1)}{2}(5a + 3b + 1).
     $$
3. (Generators) If $F$ is an $(s, j, \varepsilon)$-pseudorandom function, $z_1, \dots, z_j \in \{0, 1\}^a$ are distinct words and $jb > k$, then the function $\{0, 1\}^k \to \{0, 1\}^{jb}$ sending $x$ to $F_x(z_1)F_x(z_2)\cdots F_x(z_j)$ is an $(s, \varepsilon)$-pseudorandom generator.
4. (Several keys) Let $t, e \ge 1$ and let $c_1, \dots, c_t \in \{0, 1\}^e$ be distinct. Draw $K_1, \dots, K_t$ uniformly from $\{0, 1\}^k$, and $\rho_1, \dots, \rho_t$ as uniformly random functions on $\{0, 1\}^a$, all independently. Let $\mathcal{F}$ be the responder which answers a query $cx$ ($|c| = e$, $|x| = a$) with $F_{K_i}(x)$ if $c = c_i$ and with $0^b$ if there is no such $i$, and let $\mathcal{F}'$ be the responder using $\rho_i$ in place of $F_{K_i}$. If the function sending $(K, x)$ to $F_K(x)$ is computed by a circuit of size $r$,
   $$
   \begin{aligned}
   T = {}&q(t - 1)r \\
   &+ qt(2e + 3b + 1) \\
   &+ \frac{q(q - 1)}{2} \\
   &\qquad \cdot (5e + 5a + 3b + 1),
   \end{aligned}
   $$
   and $F$ is an $(s + T, q, \varepsilon)$-pseudorandom function, then $\mathcal{F} \approx_{s,q,t\varepsilon} \mathcal{F}'$.
5. (Linear functions) Let $a \ge 2$, suppose $F_K(x \oplus x') = F_K(x) \oplus F_K(x') \oplus F_K(0^a)$ for all $K$, $x$, $x'$, and let $s \ge 13b$, $q \ge 4$. If $F$ is an $(s, q, \varepsilon)$-pseudorandom function, then $\varepsilon \ge 1 - 2^{-b}$.
:::

## 직관

전화번호부처럼 두꺼운 책이 있는데, 쪽마다 아무 규칙 없이 고른 숫자가 적혀 있다고 합시다. 책을 가진 사람은 "몇 쪽"이라는 말을 들으면 그 쪽의 숫자를 불러 줍니다. 균등한 무작위 함수가 이 책입니다. 입력의 길이가 $a$이면 쪽이 $2^a$개라서, $a = 128$만 되어도 책을 만들 수 없습니다. 의사난수 함수는 책 없이 책을 가진 척하는 방법입니다. 짧은 열쇠 $K$만 들고 있다가 쪽 번호를 들으면 $F_K$로 숫자를 계산해 불러 줍니다. 정해진 크기와 질문의 횟수 안에서 아무도 진짜 책과 구별하지 못하면 의사난수 함수입니다.

[[pseudorandom-generator|의사난수 생성기]]와 다른 점은 출력을 다 보여 주지 않는다는 것입니다. 생성기의 출력은 통째로 공격자에게 갑니다. 의사난수 함수의 값을 다 이어 적으면 길이가 $b2^a$이므로 통째로 줄 수 없고, 공격자는 보고 싶은 자리를 골라 묻습니다. 앞의 답을 듣고 다음 질문을 정해도 됩니다.

(2)는 진짜 책을 만들지 않고도 진짜 책처럼 답하는 방법입니다. 처음 듣는 쪽 번호이면 그 자리에서 숫자를 하나 뽑아 불러 주고 적어 둡니다. 전에 들은 번호이면 적어 둔 것을 불러 줍니다. 듣는 사람에게는 책을 미리 만들어 둔 것과 아무 차이가 없습니다. 뒤의 증명에서 중계자가 무작위 함수를 흉내 내야 할 때마다 이 방법을 씁니다.

## 성질의 증명

:::proof
[[adversary-with-queries|공격자와 응답자]]의 번호를 "AQ", [[computational-indistinguishability|계산으로 구별되지 않음]]의 번호를 "CI"를 붙여 인용한다.

**(1)** $|A| = N$이라 하자. [[number-of-functions|함수의 개수]]의 (3)에 의해 $A$에서 $\{0, 1\}^b$로 가는 함수는 $2^{bN}$개이고, $x_1, \dots, x_j$에서의 값을 $y_1, \dots, y_j$로 정한 함수는 나머지 $N - j$개의 자리에서 값을 아무렇게나 정할 수 있으므로 $2^{b(N - j)}$개이다. 따라서 $P(\rho_A(x_i) = y_i,\ 1 \le i \le j) = 2^{-bj}$이다. $j = 1$로 두거나 나머지 값에 대해 더하면 각 값은 균등하고, 이 확률은 $2^{-b}$ $j$개의 곱이므로 [[independent-random-variables|독립인 확률변수]]의 (1)의 (ii)에 의해 서로 독립이다.

**(2)** (i) $x_1, \dots, x_q$ 가운데 처음 나오는 것들의 번호를 $h_1 < \cdots < h_d$라 하자. $\mathcal{L}$의 답의 열은 $u_{h_1}, \dots, u_{h_d}$를, $(\rho(x_1), \dots, \rho(x_q))$는 $\rho(x_{h_1}), \dots, \rho(x_{h_d})$를 같은 규칙으로 되풀이해 적은 것이다. 두 짧은 열은 모두 서로 독립이고 균등한 단어 $d$개이므로((1)) 분포가 같다. 여는 단어는 둘 다 $0$이므로 $p_{\mathcal{L}} = p_{[\rho]}$이고, CI (3)의 (iii)에 의해 마지막 주장이 성립한다.

(ii) 상태에 앞의 질문들과 $u_1, \dots, u_q$를 적어 둔다. 상태를 넘기는 데는 게이트가 들지 않는다. $i$번째 질문에서 $v$를 $u_i$로 두고, $h = i - 1, i - 2, \dots, 1$의 차례로 $x_h = x_i$이면 $v$를 $u_h$로 바꾸고 아니면 그대로 둔다. 마지막에 바꾼 것이 가장 작은 $h$이므로 끝의 $v$가 $\mathcal{L}$의 답이다. AQ (4)의 표에 의해 $h$ 하나에 견주기 $5a$, 고르기 $3b + 1$개의 게이트가 든다. $i$에 대해 더하면 $\sum_{i=1}^{q}(i - 1) = q(q-1)/2$배이다.

**(3)** 여는 단어를 읽고 $z_1, \dots, z_j$를 차례로 물은 뒤 답을 이은 단어를 여는 단어로 내는 중계자는, $z_1, \dots, z_j$를 상태에 적어 두면 게이트를 쓰지 않는다. CI (2)의 (ii)를 질문이 $0$번인 공격자에 쓰면 $F_{U_k}(z_1) \cdots F_{U_k}(z_j) \approx_{s,\varepsilon} \rho(z_1) \cdots \rho(z_j)$이고, 오른쪽은 (1)에 의해 $U_{jb}$와 분포가 같다.

**(4)** $0 \le i \le t$에 대하여 $l \le i$이면 $\rho_l$을, $l > i$이면 $F_{K_l}$을 쓰는 응답자를 $\mathcal{H}_i$라 하자. $\mathcal{H}_0 = \mathcal{F}$이고 $\mathcal{H}_t = \mathcal{F}'$이다. $1 \le i \le t$라 하고, $[F_K]$나 $[\rho]$에게 묻는 중계자 $\mathcal{S}$를 다음과 같이 만든다. 미리 $l > i$인 $K_l$과, $\{0, 1\}^b$의 $u_1, \dots, u_q$를 균등하게 서로 독립으로 뽑아 상태에 적어 둔다. 질문 $cx$를 받으면
- $x$를 물어 답 $y$를 듣고 $v_i = y$로 둔다.
- $l > i$이면 $v_l = F_{K_l}(x)$를 계산한다. 게이트가 $(t - i)r \le (t - 1)r$개 이하이다.
- (2)의 (ii)를 길이 $e + a$인 질문 $cx$에 써서 단어 $w$를 얻고, $l < i$이면 $v_l = w$로 둔다.
- $v = 0^b$에서 시작해 $l = 1, \dots, t$의 차례로 $c = c_l$이면 $v$를 $v_l$로 바꾼다. $l$마다 게이트가 $2e + 3b + 1$개 이하이다. $v$로 답한다.

$q$번의 질문에 드는 게이트를 더하면 $T$ 이하이고, 구간 $1, \dots, q$마다 한 번씩 묻는다. 정해진 질문들에 대하여, $l < i$인 $c_l$로 시작하는 질문에 쓰인 $w$들의 분포는 (2)의 (i)에 의해 $\{0, 1\}^{e+a}$ 위의 균등한 무작위 함수의 값과 같고, (1)에 의해 그것은 $\rho_1, \dots, \rho_{i-1}$의 값과 같은 분포이다. 다른 열쇠나 $\mathcal{S}$가 듣는 답과는 독립이다. 그러므로 $[F_K]$에게 물으면 $\mathcal{S}^{[F_K]}$의 $p$는 $\mathcal{H}_{i-1}$의 것과 같고, $[\rho]$에게 물으면 $\mathcal{H}_i$의 것과 같다. CI (2)의 (iii)과 (3)의 (iii)에 의해 $\mathcal{H}_{i-1} \approx_{s,q,\varepsilon} \mathcal{H}_i$이다. CI (1)로 $t$번 이으면 된다.

**(5)** $x$와 $x'$을 $0^a$이 아닌 서로 다른 두 단어라 하면 $0^a, x, x', x \oplus x'$은 서로 다르다. 이 넷을 물어 답 $y_1, y_2, y_3, y_4$를 듣고, $y_1 \oplus y_2 = y_3 \oplus y_4$이면 $1$을 내는 공격자를 생각하자. 질문은 조언에 적어 두고, 견주는 데 AQ (4)에 의해 $4b + 4b + 5b = 13b$개 이하의 게이트를 쓴다. $[F_K]$에서는 가정에 의해 늘 $1$이다. $[\rho]$에서는 (1)에 의해 $y_1, y_2, y_3$이 무엇이든 $y_4$가 균등하므로 확률이 $2^{-b}$이다.
:::

## 예시와 반례

:::example[질문이 한 번이면 충분한 함수]
$b = k$이고 $F_K(x) = K$로 $x$를 쓰지 않는 함수를 생각합시다. 질문을 한 번만 하면 답은 균등한 단어이므로 $F$는 모든 $s$에서 $(s, 1, 0)$-의사난수 함수입니다. 두 번 물으면 달라집니다. 서로 다른 두 질문의 답이 같은지 보는 크기 $5b$인 공격자의 이점은 $1 - 2^{-b}$입니다. 질문의 횟수를 따로 적는 까닭입니다.
:::

:::example[열쇠가 짧으면 표를 외우는 공격자]
열쇠가 $2^k$가지이므로, 서로 다른 질문 $j$개의 답을 들은 공격자가 "이런 답을 주는 열쇠가 있는가"를 표로 확인할 수 있습니다. $jb$글자의 함수이므로 크기는 $5 \cdot 2^{jb} - 4$ 이하입니다. $[F_K]$에서는 늘 있고, $[\rho]$에서는 있을 확률이 $2^k/2^{jb}$ 이하입니다. $jb = k + 1$이면 이점이 $\frac{1}{2}$ 이상입니다. (3)이 주는 생성기에 [[pseudorandom-generator|의사난수 생성기]]의 출력을 모두 외우는 공격과 같은 생각입니다.
:::

:::counterexample[열쇠와 입력을 더하기만 한 함수]
$a = b = k \ge 2$이고 $F_K(x) = K \oplus x$라 합시다. 답 하나하나는 균등하지만 $F_K(x) \oplus F_K(x') = x \oplus x'$이 열쇠와 관계없이 성립합니다. (5)의 조건도 만족합니다. 이 함수에는 질문 두 번이면 충분합니다. $0^a$과 $1^a$을 묻고 두 답이 글자마다 모두 다른지 보면 이점이 $1 - 2^{-b}$입니다.
:::

## 확인 질문

:::check[공격자가 질문을 하나도 하지 않으면 $[F_K]$와 $[\rho]$를 구별할 수 있는가?]
없습니다. 여는 단어가 둘 다 $0$이므로 출력이 같습니다. 어떤 $F$도 $(s, 0, 0)$-의사난수 함수입니다.
:::

:::check[(2)에서 $i$번째 질문에 새 단어를 뽑아 답하되, 전에 받은 질문인지 살피지 않으면 어떻게 되는가?]
같은 질문을 두 번 하는 공격자가 알아챕니다. $[\rho]$는 두 번 다 같은 답을 하지만, 살피지 않는 응답자의 두 답은 확률 $2^{-b}$로만 같습니다. 모든 질문이 서로 다르다고 정해진 경우에는 살피지 않아도 분포가 같습니다.
:::
