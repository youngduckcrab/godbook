---
title: 한 번 쓰는 열쇠의 계산적 비밀성
title_en: Indistinguishable Encryption for One-Time Keys
aliases: [원문의 구별 불가능성, 의미론적 안전성, 계산적 비밀성, 의사난수로 만든 일회용 암호, message indistinguishability, semantic security, computational secrecy, one-time encryption]
kind: theorem
field: information-theory
msc: ["94A60"]
level: undergrad
summary: 어떤 두 원문의 암호문도 정해진 크기의 회로로는 구별되지 않는다는 비밀성을 정의하고, 의사난수 생성기의 출력을 원문에 더하는 암호가 이것을 만족한다는 것을 증명한다. 암호문을 보고 원문에 관한 어떤 함수를 맞히는 확률이 보지 않고 맞히는 확률보다 거의 크지 않다는 것과 같은 말임도 보인다. 열쇠가 원문보다 짧아도 되는 대신 열쇠는 한 번만 쓴다.
requires: [symmetric-encryption-scheme, perfect-secrecy, statistical-distance, short-keys-and-distinguishable-messages, adversary-with-queries, computational-indistinguishability, pseudorandom-generator, uniform-distribution, order-properties-of-reals]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "Definition 4, p. 9; Definition 7 과 그 앞의 문단, p. 10; Lemma 8, 9 와 그 증명, p. 11–12; Exercise 3, p. 12; Definition 14 뒤의 문단, p. 16; 생성기로 만든 암호와 Lemma 16, p. 16–17"
    checked: original
    note: "(1)은 Lemma 16, (2)는 Lemma 9, (3)은 Lemma 8 에 해당하고, (4)의 (i)은 p. 10 에 말로 적혀 있다. 예 '열쇠 128글자로 긴 글을'의 수는 p. 16 이 드는 값이고, 반례 '같은 열쇠를 두 번 쓰기'는 Exercise 3 의 한 경우이다. Definition 7 은 암호문을 보지 않고 거의 같은 확률로 맞히는 알고리즘이 있다는 꼴이고, Lemma 9 에서 그 알고리즘은 암호화를 한 번 계산한다. 이 항목은 원문에 관한 미리 아는 정보를 따로 두지 않고, 보지 않고 맞히는 확률을 f(M) 의 값 가운데 가장 큰 확률로 적는다. 견주는 데 드는 크기를 이 사이트의 회로로 다시 세었다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Computational Security, lec_02_computational-security.md:97–166 (#compsecconcdef, #twotomanycomp)"
    checked: original
    note: "두 원문 가운데 하나를 골라 암호화했을 때 맞히는 확률이 1/2 을 조금 넘을 뿐이라는 꼴로 정의한다. #twotomanycomp 는 원문을 집합에서 균등하게 뽑아 원문 전체를 맞히는 경우이고, (2)는 아무 분포의 원문과 아무 함수에 대한 것이다. (3)의 증명은 두 원문 가운데 하나를 고르는 꼴을 쓴다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
[[symmetric-encryption-scheme|대칭 암호 체계]]와 그 기호 $\mathcal{M}$, $\mathcal{K}$, $\mathcal{C}$, $\operatorname{Enc}(K, m)$은 그 항목의 것이고, 공격자의 크기와 판별자, $x \oplus y$는 [[adversary-with-queries|공격자와 응답자]], $\approx_{s,\varepsilon}$은 [[computational-indistinguishability|계산으로 구별되지 않음]], $U_n$과 의사난수 생성기는 [[pseudorandom-generator|의사난수 생성기]]의 것이다. $n, \ell \ge 1$과 $k, s \ge 0$은 정수, $\varepsilon \ge 0$은 실수이다. 암호문의 집합이 $\mathcal{C} = \{0, 1\}^n$인 체계만 생각한다.

**한 번 쓰는 열쇠의 비밀성.** 체계가 **한 번 쓰는 열쇠에서 $(s, \varepsilon)$-비밀**이라는 것은 정확히, 모든 $m_0, m_1 \in \mathcal{M}$에서
$$
\begin{aligned}
&\operatorname{Enc}(K, m_0) \\
&\quad \approx_{s,\varepsilon} \operatorname{Enc}(K, m_1)
\end{aligned}
$$
일 때이다. 이 성질을 **원문의 구별 불가능성**(message indistinguishability)이라고도 한다.

다음이 성립한다.

1. (의사난수를 더하기) $k < n$이고 $G : \{0, 1\}^k \to \{0, 1\}^n$이 $(s + n, \varepsilon)$-의사난수 생성기라 하자. $\mathcal{K} = \{0, 1\}^k$, $\mathcal{M} = \mathcal{C} = \{0, 1\}^n$이고 열쇠가 균등하며
   $$
   \begin{aligned}
   \operatorname{Enc}(x, m) &= m \oplus G(x), \\
   \operatorname{Dec}(x, c) &= c \oplus G(x)
   \end{aligned}
   $$
   인 결정적인 체계는 한 번 쓰는 열쇠에서 $(s, 2\varepsilon)$-비밀이다.
2. (원문의 함수를 맞히기) 체계가 한 번 쓰는 열쇠에서 $(s + 2\ell, \varepsilon)$-비밀이라 하자. $M$이 $\mathcal{M}$의 무작위 원소이고 열쇠와 난수의 쌍 $(K, W)$와 독립이며, $f : \mathcal{M} \to \{0, 1\}^\ell$이 아무 함수이면, 질문을 하지 않고 크기가 $s$ 이하이며 출력의 길이가 $\ell$인 모든 공격자 $\mathcal{A}$에서
   $$
   \begin{aligned}
   &P\bigl(\mathcal{A}(\operatorname{Enc}(K, W, M)) = f(M)\bigr) \\
   &\le \max_{a \in \{0, 1\}^\ell} P(f(M) = a) + \varepsilon
   \end{aligned}
   $$
   이다. 여기서 $\mathcal{A}(c)$는 여는 단어가 $c$일 때의 출력이다.
3. (거꾸로) $\ell = 1$이라 하자. 원문 둘 가운데 하나를 균등하게 뽑은 모든 $M$과 모든 $f : \mathcal{M} \to \{0, 1\}$에서, 크기가 $s$ 이하인 모든 $\mathcal{A}$가 (2)의 부등식을 만족하면, 체계는 한 번 쓰는 열쇠에서 $(s, 2\varepsilon)$-비밀이다.
4. (완전 비밀과 견주기)
   - (i) 체계가 [[perfect-secrecy|완전 비밀]]인 것은 정확히, 모든 $s$에서 한 번 쓰는 열쇠에서 $(s, 0)$-비밀일 때이다.
   - (ii) $\mathcal{K} = \{0, 1\}^k$, $\mathcal{M} = \{0, 1\}^{n'}$이고 $0 \le k < n'$이라 하자. 체계가 한 번 쓰는 열쇠에서 $(s, \varepsilon)$-비밀이고 $\varepsilon < 1 - 2^{-(n' - k)}$이면 $s < 5 \cdot 2^n - 4$이다.
:::

:::english
Symmetric encryption schemes and the notation $\mathcal{M}$, $\mathcal{K}$, $\mathcal{C}$, $\operatorname{Enc}(K, m)$, the size of adversaries, distinguishers, $x \oplus y$, $\approx_{s,\varepsilon}$, $U_n$ and pseudorandom generators are as in the corresponding entries. Here $n, \ell \ge 1$ and $k, s \ge 0$ are integers and $\varepsilon \ge 0$ is real. Only schemes whose set of ciphertexts is $\mathcal{C} = \{0, 1\}^n$ are considered.

**Secrecy for one-time keys.** A scheme is **$(s, \varepsilon)$-secret for one-time keys** if and only if for all $m_0, m_1 \in \mathcal{M}$
$$
\begin{aligned}
&\operatorname{Enc}(K, m_0) \\
&\quad \approx_{s,\varepsilon} \operatorname{Enc}(K, m_1).
\end{aligned}
$$
This property is also called **message indistinguishability**.

The following hold.

1. (Adding pseudorandomness) Let $k < n$ and let $G : \{0, 1\}^k \to \{0, 1\}^n$ be an $(s + n, \varepsilon)$-pseudorandom generator. The deterministic scheme with $\mathcal{K} = \{0, 1\}^k$, $\mathcal{M} = \mathcal{C} = \{0, 1\}^n$, a uniform key, and
   $$
   \begin{aligned}
   \operatorname{Enc}(x, m) &= m \oplus G(x), \\
   \operatorname{Dec}(x, c) &= c \oplus G(x)
   \end{aligned}
   $$
   is $(s, 2\varepsilon)$-secret for one-time keys.
2. (Guessing a function of the plaintext) Suppose the scheme is $(s + 2\ell, \varepsilon)$-secret for one-time keys. Let $M$ be a random element of $\mathcal{M}$ independent of the pair $(K, W)$ of key and coins, and let $f : \mathcal{M} \to \{0, 1\}^\ell$ be any function. Then every adversary $\mathcal{A}$ making no queries, of size at most $s$ and output length $\ell$, satisfies
   $$
   \begin{aligned}
   &P\bigl(\mathcal{A}(\operatorname{Enc}(K, W, M)) = f(M)\bigr) \\
   &\le \max_{a \in \{0, 1\}^\ell} P(f(M) = a) + \varepsilon.
   \end{aligned}
   $$
   Here $\mathcal{A}(c)$ is the output when the opening word is $c$.
3. (Converse) Let $\ell = 1$. If, for every $M$ uniform on two plaintexts and every $f : \mathcal{M} \to \{0, 1\}$, every $\mathcal{A}$ of size at most $s$ satisfies the inequality in (2), then the scheme is $(s, 2\varepsilon)$-secret for one-time keys.
4. (Comparison with perfect secrecy)
   - (i) A scheme is perfectly secret if and only if it is $(s, 0)$-secret for one-time keys for every $s$.
   - (ii) Let $\mathcal{K} = \{0, 1\}^k$ and $\mathcal{M} = \{0, 1\}^{n'}$ with $0 \le k < n'$. If the scheme is $(s, \varepsilon)$-secret for one-time keys and $\varepsilon < 1 - 2^{-(n' - k)}$, then $s < 5 \cdot 2^n - 4$.
:::

## 직관

봉투 두 개를 앞에 두고 "하나에는 '예', 다른 하나에는 '아니요'가 들어 있다"고 알려 준 뒤, 봉투를 아무리 만져 보고 비춰 보아도 어느 쪽인지 모르게 만들었다고 합시다. 이 봉투는 편지를 잘 숨깁니다. 정의가 요구하는 것이 이것입니다. 공격자는 두 원문을 이미 알고 있고, 모르는 것은 둘 가운데 어느 쪽인지뿐입니다. 그것조차 알아내지 못한다면 그보다 적게 알 때는 더 알아내지 못할 것 같습니다. (2)가 이 짐작을 증명합니다. 원문에 관한 어떤 함수 $f$를 노리더라도, 암호문을 본 공격자는 가장 그럴듯한 값을 무턱대고 부르는 것보다 $\varepsilon$ 넘게 잘할 수 없습니다.

(1)의 암호는 [[one-time-pad|일회용 암호표]]에서 열쇠를 의사난수로 바꾼 것입니다. 일회용 암호표에서는 균등한 단어 $U_n$을 원문에 더하므로 암호문이 원문에 관해 아무것도 말해 주지 않습니다. $U_n$ 대신 $G(U_k)$를 더했을 때 무엇이 달라진다면, 그 차이를 알아보는 공격자가 곧 $G(U_k)$와 $U_n$을 구별하는 판별자가 됩니다. 원문이 둘이라 이 일을 두 번 하므로 이점이 $2\varepsilon$입니다.

열쇠가 원문보다 짧으면 완전 비밀은 될 수 없습니다. (4)의 (ii)는 그 사실이 여기서 사라진 것이 아니라 아주 큰 공격자의 이야기로 밀려났다는 것을 보여 줍니다.

정의에서 공격자는 암호문을 하나만 봅니다. 같은 열쇠로 두 번 암호화했을 때의 안전성은 이 정의가 다루지 않고, (1)의 암호는 실제로 그때 무너집니다.

## 증명

:::idea
암호문의 분포 $m \oplus G(U_k)$와 $U_n$을 견주고, $U_n$을 거쳐 두 원문을 잇는다. 원문의 함수를 맞히는 공격자는 원문마다 "출력이 $f(m)$인가"를 묻는 판별자가 된다.
:::

:::hint
$m$을 고정하면 $y$를 $m \oplus y$로 보내는 함수는 게이트 $n$개로 계산되고 $U_n$의 분포를 바꾸지 않는다.
:::

:::hint
(2)에서는 원문 $m_0$ 하나를 정해 두고, 모든 $m$에서 $\operatorname{Enc}(K, m)$을 $\operatorname{Enc}(K, m_0)$으로 바꾼다. 바꾸고 나면 공격자의 출력은 $M$과 독립이다.
:::

:::proof
[[computational-indistinguishability|계산으로 구별되지 않음]]의 번호를 "CI", [[adversary-with-queries|공격자와 응답자]]의 번호를 "AQ"를 붙여 인용한다.

**(1)** $(m \oplus G(x)) \oplus G(x) = m$이므로 복호의 정확성이 성립한다. $m \in \{0, 1\}^n$이라 하자. $g_m(y) = m \oplus y$는 AQ (4)에 의해 크기가 $n$ 이하인 회로로 계산되므로, 가정과 CI (2)의 (i)에 의해 $m \oplus G(U_k) \approx_{s,\varepsilon} m \oplus U_n$이다. $g_m$은 $\{0, 1\}^n$의 전단사이므로 $m \oplus U_n$은 $U_n$과 분포가 같다. 곧 모든 $m$에서 $\operatorname{Enc}(K, m) \approx_{s,\varepsilon} U_n$이다. $m_0$, $m_1$에서 이것을 쓰고 CI (1)로 이으면 $\operatorname{Enc}(K, m_0) \approx_{s,2\varepsilon} \operatorname{Enc}(K, m_1)$이다.

**(2)** $m_0 \in \mathcal{M}$을 하나 정한다. $m \in \mathcal{M}$에 대하여 $\mathcal{A}(c) = f(m)$이면 $1$, 아니면 $0$을 내는 판별자를 $D_m$이라 하자. $f(m)$은 정해진 단어이므로 AQ (4)에 의해 $\mathcal{A}$의 회로에 게이트를 $2\ell$개 이하 더해 $D_m$을 얻고, 크기는 $s + 2\ell$ 이하이다. 가정에 의해
$$
\begin{aligned}
&P\bigl(\mathcal{A}(\operatorname{Enc}(K, m)) = f(m)\bigr) \\
&\le P\bigl(\mathcal{A}(\operatorname{Enc}(K, m_0)) = f(m)\bigr) \\
&\quad + \varepsilon
\end{aligned}
$$
이다. $M$과 $(K, W)$가 독립이므로 [[symmetric-encryption-scheme|대칭 암호 체계]]의 (1)의 (i)에 의해 (2)의 왼쪽은 위 부등식의 왼쪽에 $P(M = m)$을 곱해 더한 것이다. 따라서
$$
\begin{aligned}
&P\bigl(\mathcal{A}(\operatorname{Enc}(K, W, M)) = f(M)\bigr) \\
&\le \sum_{m \in \mathcal{M}} P(M = m) \\
&\qquad \cdot P\bigl(\mathcal{A}(\operatorname{Enc}(K, m_0)) = f(m)\bigr) \\
&\quad + \varepsilon
\end{aligned}
$$
이다. 합을 $f(m) = a$인 $m$끼리 묶으면
$$
\begin{aligned}
&\sum_{a \in \{0, 1\}^\ell} P(f(M) = a) \\
&\qquad \cdot P\bigl(\mathcal{A}(\operatorname{Enc}(K, m_0)) = a\bigr)
\end{aligned}
$$
이다. 둘째 인수를 $a$에 대해 더하면 $1$이므로 이 합은 $\max_a P(f(M) = a)$ 이하이다.

**(3)** $m_0 \ne m_1$이라 하자($m_0 = m_1$이면 보일 것이 없다). $D$를 크기가 $s$ 이하인 판별자라 하고
$$
\begin{aligned}
\alpha &= P\bigl(D(\operatorname{Enc}(K, m_0)) = 1\bigr), \\
\beta &= P\bigl(D(\operatorname{Enc}(K, m_1)) = 1\bigr)
\end{aligned}
$$
이라 하자. $M$을 $\{m_0, m_1\}$에서 균등하게 뽑으면, $f(m_0) = 0$, $f(m_1) = 1$인 $f$에서 $\max_a P(f(M) = a) = \frac{1}{2}$이고 $D$가 $f(M)$을 맞힐 확률은 $\frac{1}{2}(1 - \alpha) + \frac{1}{2}\beta$이다. 가정에 의해 $\beta - \alpha \le 2\varepsilon$이다. $f$ 대신 $f'(m_0) = 1$, $f'(m_1) = 0$인 $f'$을 쓰면 맞힐 확률이 $\frac{1}{2}\alpha + \frac{1}{2}(1 - \beta)$이므로 $\alpha - \beta \le 2\varepsilon$이다. 따라서 $D$의 이점은 $2\varepsilon$ 이하이다.

**(4)** (i) 완전 비밀이면 $\operatorname{Enc}(K, m_0)$과 $\operatorname{Enc}(K, m_1)$의 분포가 같으므로 모든 판별자의 이점이 $0$이다. 거꾸로 $s = 5 \cdot 2^n - 4$에서 $(s, 0)$-비밀이면 CI (3)의 (ii)에 의해 $\operatorname{sd}(\operatorname{Enc}(K, m_0), \operatorname{Enc}(K, m_1)) = 0$이고, [[statistical-distance|통계적 거리]]의 (2)에 의해 두 분포가 같다.

(ii) [[short-keys-and-distinguishable-messages|짧은 열쇠와 구별되는 원문]]의 (3)에 의해 $\operatorname{sd}(\operatorname{Enc}(K, m_0), \operatorname{Enc}(K, m_1)) \ge 1 - 2^{-(n' - k)} > \varepsilon$인 $m_0$, $m_1$이 있다. $s \ge 5 \cdot 2^n - 4$라면 CI (3)의 (ii)에 의해 이 거리가 $\varepsilon$ 이하여야 하므로 모순이다.
:::

## 예시와 반례

:::example[투표지 한 장]
$\mathcal{M}$에 "찬성"과 "반대"를 나타내는 두 단어가 있고, 투표하는 사람의 $60\%$가 찬성이라 합시다. 암호문을 보지 않아도 "찬성"이라고 부르면 $0.6$의 확률로 맞습니다. (2)에서 $\ell = 1$로 두면, 체계가 한 번 쓰는 열쇠에서 $(s + 2, \varepsilon)$-비밀일 때 크기가 $s$ 이하인 공격자가 맞힐 확률은 $0.6 + \varepsilon$ 이하입니다. 비밀성은 맞힐 확률을 $0$으로 만드는 것이 아니라, 암호문이 보탬이 되지 않게 하는 것입니다.
:::

:::example[열쇠 128글자로 긴 글을]
$(2^{60}, 2^{-40})$-의사난수 생성기 $G : \{0, 1\}^{128} \to \{0, 1\}^{n}$이 있고 $n = 2^{20}$이라 가정합시다. (1)은 글자가 백만 개쯤인 원문을 열쇠 $128$글자로 암호화하는 체계가 한 번 쓰는 열쇠에서 $(2^{60} - 2^{20}, 2^{-39})$-비밀이라고 말합니다. [[one-time-pad|일회용 암호표]]라면 열쇠도 $2^{20}$글자가 필요합니다.
:::

:::counterexample[같은 열쇠를 두 번 쓰기]
(1)의 체계에서 같은 열쇠 $x$로 $m$과 $m'$을 암호화하면 두 암호문의 $\oplus$가 $m \oplus m'$입니다. $G$가 무엇이든 그렇습니다. 암호문 두 개를 받은 공격자는 원문이 $(w, w)$였는지 $(w, w')$이었는지($w \ne w'$)를 두 암호문이 같은지만 보고 언제나 맞힙니다. $5n$개의 게이트로 이점 $1$입니다. "한 번 쓰는 열쇠"라는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$f$가 상수함수이면 (2)는 무엇을 말하는가?]
오른쪽이 $1 + \varepsilon$이므로 새로 알려 주는 것이 없습니다. 원문을 보지 않아도 상수의 값은 이미 알고 있으니 당연합니다.
:::

:::check[(1)의 체계에서 원문의 길이가 제각각이어도 되는가?]
이 진술의 원문은 모두 길이가 $n$입니다. 원문의 길이만큼만 $G$의 출력을 더하고 그대로 보내면 암호문의 길이가 원문의 길이를 알려 주므로, 길이가 다른 두 원문은 바로 구별됩니다. 짧은 원문은 길이를 맞추는 규칙을 정해 $n$글자로 늘린 뒤에 암호화해야 합니다.
:::
